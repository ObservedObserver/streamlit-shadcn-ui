import streamlit as st
import streamlit_shadcn_ui as ui


st.title("Report setup")
draft = st.session_state.setdefault(
    "report_setup_draft", {"name": "", "frequency": "Weekly"}
)
step = st.session_state.get("report_setup_step", 1)

if step == 1:
    st.subheader("1. Name your report")
    with st.form("report_setup_name_form"):
        with ui.elements(key="report-setup-name") as el:
            with el.field(
                "Report name", error=st.session_state.get("report_setup_error")
            ):
                name = el.input("Report name", draft["name"], key="name")
        next_step = st.form_submit_button("Continue")

    if next_step:
        draft["name"] = name.value
        if len(name.value.strip()) < 3:
            st.session_state.report_setup_error = "Enter at least three characters."
        else:
            st.session_state.pop("report_setup_error", None)
            st.session_state.report_setup_step = 2
        st.rerun()

elif step == 2:
    st.subheader("2. Choose a schedule")
    st.write("Report name:", draft["name"].strip())
    with st.form("report_setup_schedule_form"):
        with ui.elements(key="report-setup-schedule") as el:
            with el.field("Frequency"):
                frequency = el.select(
                    "Frequency",
                    ["Weekly", "Daily"],
                    value=draft["frequency"],
                    key="frequency",
                )
        finish = st.form_submit_button("Save schedule")
        back = st.form_submit_button("Back")

    if finish or back:
        draft["frequency"] = frequency.value
        if finish:
            st.session_state.report_setup_saved = {
                "name": draft["name"].strip(),
                "frequency": draft["frequency"],
            }
            st.session_state.report_setup_step = 3
        else:
            st.session_state.report_setup_step = 1
        st.rerun()

else:
    saved = st.session_state.report_setup_saved
    st.success(f"{saved['frequency']} schedule saved for {saved['name']}.")
    if st.button("Edit schedule"):
        st.session_state.report_setup_step = 1
        st.rerun()
