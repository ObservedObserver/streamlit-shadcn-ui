import importlib
import inspect
import itertools
import unittest
from unittest.mock import MagicMock, patch

import streamlit_shadcn_ui as ui
from streamlit_shadcn_ui.v2._protocol import MAX_OPTIONS
from test_elements import prepared_state

elements_module = importlib.import_module("streamlit_shadcn_ui.v2.elements")
chart_module = importlib.import_module("streamlit_shadcn_ui.v2.widgets.chart")
table_module = importlib.import_module("streamlit_shadcn_ui.v2.widgets.table")


class ElementsDataTests(unittest.TestCase):
    def setUp(self):
        state = patch.object(
            elements_module,
            "prepare_elements_state",
            side_effect=lambda **kw: prepared_state(kw["node_defaults"]),
        )
        state.start()
        self.addCleanup(state.stop)
        mount = patch.object(elements_module, "mount", return_value={})
        self.mount = mount.start()
        self.addCleanup(mount.stop)

    def test_all_chart_families_share_the_standalone_data_contract(self):
        rows = [
            {"month": month, "visits": count}
            for month, count in [("Jan", 1), ("Feb", 2), ("Mar", 3)]
        ]
        families = {
            "line": {},
            "area": {"stacked": True},
            "bar": {"horizontal": True},
            "pie": {"donut": True},
            "radar": {},
            "radial": {},
        }
        expected = []
        with patch.object(chart_module, "mount_stateless") as standalone:
            with ui.elements(key="report") as el:
                with el.tabs(key="panels"):
                    with el.tab("summary", "Summary"):
                        for family, options in families.items():
                            name = f"{family}_chart"
                            node = getattr(el, name)
                            widget = getattr(ui, name)
                            params = inspect.signature(widget).parameters
                            self.assertEqual(
                                list(inspect.signature(node).parameters),
                                [p for p in params if p != "width"],
                            )
                            widget(rows, "month", "visits", **options)
                            expected.append(standalone.call_args.kwargs["props"])
                            self.assertIsNone(
                                node(iter(rows), "month", "visits", **options)
                            )
        self.mount.assert_called_once()
        data = self.mount.call_args.kwargs["data"]
        charts = data["props"]["nodes"][0]["children"][0]["children"]
        self.assertEqual([c["props"] for c in charts], expected)
        self.assertTrue(all(c["type"] == "chart" for c in charts))
        self.assertEqual(data["state"]["value"]["nodes"], {})

    def test_table_serializes_the_same_rows_labels_caption_and_height(self):
        data = [{"month": "Jan", "visits": 8}]
        columns = [ui.TableColumn("visits", "Visits")]
        with patch.object(table_module, "mount_stateless") as standalone:
            ui.table(data, columns, caption="Counts", max_height=180)
            with ui.elements(key="details") as el:
                with el.card():
                    with el.card_content():
                        el.table(data, columns, caption="Counts", max_height=180)
        card = self.mount.call_args.kwargs["data"]["props"]["nodes"][0]
        node = card["children"][0]["children"][0]
        self.assertEqual(node["type"], "table")
        self.assertEqual(node["props"], standalone.call_args.kwargs["props"])
        with self.assertRaisesRegex(ValueError, "default column alignment"):
            with ui.elements(key="alignment") as el:
                el.table(data, [ui.TableColumn("visits", align="right")])
        self.mount.assert_called_once()

    def test_static_table_limits_stop_consuming_rows_and_columns(self):
        def inputs(count, transform):
            for index in itertools.count():
                if index >= count:
                    self.fail("Static table consumed input beyond its declared limit.")
                yield transform(index)

        with self.assertRaisesRegex(ValueError, "table rows exceeds the 10,000-item"):
            with ui.elements(key="rows") as el:
                el.table(inputs(MAX_OPTIONS + 1, lambda n: {"x": n}))
        with self.assertRaisesRegex(ValueError, "table columns exceeds the 10,000-item"):
            with ui.elements(key="columns") as el:
                el.table([], inputs(MAX_OPTIONS + 1, lambda n: ui.TableColumn(str(n))))
        frame = MagicMock()
        frame.__len__.return_value = MAX_OPTIONS + 1
        with self.assertRaisesRegex(ValueError, "table rows exceeds the 10,000-item"):
            ui.table(frame)
        frame.to_dict.assert_not_called()
        self.mount.assert_not_called()

        with ui.elements(key="at-limit") as el:
            el.table(({"value": n} for n in range(MAX_OPTIONS)))
            el.table([], (ui.TableColumn(str(n)) for n in range(MAX_OPTIONS)))
        rows, columns = self.mount.call_args.kwargs["data"]["props"]["nodes"]
        self.assertEqual(len(rows["props"]["rows"]), MAX_OPTIONS)
        self.assertEqual(len(columns["props"]["columns"]), MAX_OPTIONS)

    def test_hidden_panels_share_the_root_payload_budget(self):
        rows = [{"category": "x" * 16000, "value": 1}] * 70
        with self.assertRaisesRegex(ValueError, "2 MiB"):
            with ui.elements(key="oversized") as el:
                with el.tabs(key="report"):
                    with el.tab("summary", "Summary"):
                        el.line_chart(rows)
                    with el.tab("details", "Details"):
                        el.table(rows)
        self.mount.assert_not_called()
