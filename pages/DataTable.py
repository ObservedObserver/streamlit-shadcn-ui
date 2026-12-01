from pathlib import Path

import streamlit as st
import streamlit_shadcn_ui as ui

st.header("Data Table")
st.caption("Search records, select an action, and edit the record in a detail panel.")
if "data_table_demo_records" not in st.session_state:
    st.session_state.data_table_demo_records = [
        {"id": "alpha", "name": "Alpha", "status": "Draft", "amount": 100},
        {"id": "beta", "name": "Beta", "status": "Ready", "amount": 20},
        {"id": "gamma", "name": "Gamma", "status": "Draft", "amount": 75},
    ]
records = st.session_state.data_table_demo_records
result = ui.data_table(
    records,
    columns=["name", "status", "amount"],
    key="data-table-demo",
    row_id="id",
    page_size=2,
    actions=[{"id": "edit", "label": "Edit details"}],
)
if result.action:
    previous = st.session_state.get("data_table_demo_editor", {})
    st.session_state.data_table_demo_editor = {
        "row_id": result.action.row_id,
        "request": previous.get("request", 0) + 1,
        "name_error": None,
    }
st.write("Selected records: " + (", ".join(result.selected_ids) or "none"))
editor = st.session_state.get("data_table_demo_editor", {})
record = next((row for row in records if row["id"] == editor.get("row_id")), None)
if record:
    request = str(editor["request"])
    revision = record.get("revision", 0)
    with ui.elements(key="record-editor") as el:
        with el.sheet(
            "Edit record",
            key="details",
            trigger_label=None,
            open_request=request if result.action else None,
            description=f"Editing {record['id']} in this session. Revision {revision}.",
        ):
            # Each edit starts with the saved values, including after cancellation.
            with el.field("Name", key=f"name-{request}", error=editor["name_error"]):
                name = el.input("Name", record["name"], key="name")
            with el.field("Status", key=f"status-{request}"):
                status = el.select(
                    "Status", ["Draft", "Ready"], value=record["status"], key="status"
                )
            with el.sheet_footer(key=f"actions-{request}"):
                save = el.button("Save record", key="save")
                el.sheet_close_button("Cancel", key="cancel")
    if save.clicked:
        proposed_name = name.value.strip()
        error = None if proposed_name else "Enter a record name."
        changed = (proposed_name, status.value) != (record["name"], record["status"])
        if error is None and changed:
            record.update(name=proposed_name, status=status.value, revision=revision + 1)
            editor["name_error"] = None
            st.rerun()
        if error != editor["name_error"]:
            editor["name_error"] = error
            st.rerun()

st.markdown(
    (Path(__file__).resolve().parents[1] / "docs/components/data_table.md").read_text()
)
