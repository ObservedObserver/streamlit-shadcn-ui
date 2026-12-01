import streamlit as st
import streamlit_shadcn_ui as ui

runs = st.session_state.get("runs", 0) + 1
st.session_state["runs"] = runs
st.button("Refresh report")
st.caption(f"Python runs: {runs}")
rows = [
    {"month": month, "visits": count}
    for month, count in [("Jan", 186), ("Feb", 305), ("Mar", 237)]
]
modal = st.query_params.get("modal")
if modal in ("sheet", "dialog"):
    outside = st.session_state.get("outside", modal == "sheet")
    with ui.elements(key="modal-report") as el:
        with el.tabs(key="outer", default_value="other" if outside else "source"):
            with el.tab("source", "Origin"):
                if modal == "sheet":
                    popup = el.sheet("Portal report", key="popup", open_request="report")
                else:
                    popup = el.dialog("Portal report", key="popup", trigger_label="Open report")
                with popup:
                    with el.tabs(key="inner", label="Portal details"):
                        with el.tab("visits", "Visits"):
                            el.line_chart(rows, title="Trend")
                        with el.tab("counts", "Counts"):
                            el.bar_chart(rows, title="Monthly counts")
                    hide_origin = el.button("Switch origin tab", key="switch")
            with el.tab("other", "Other"):
                el.text("Outside report")
    if hide_origin.clicked and not outside:
        st.session_state.outside = True
        st.rerun()
    st.stop()

with ui.elements(key="analysis") as el:
    with el.tabs(key="report", label="Visitor report", default_value="details"):
        with el.tab("summary", "Summary"):
            el.line_chart(rows, "month", {"visits": "Visits"}, title="Visitors")
        with el.tab("details", "Details"):
            el.table(rows, caption="Monthly visits")

ui.line_chart(rows, "month", {"visits": "Visits"}, title="Reference chart")
