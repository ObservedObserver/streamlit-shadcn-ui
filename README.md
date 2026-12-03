<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ObservedObserver/streamlit-shadcn-ui/main/docs/assets/readme/hero-dark.png">
  <img alt="streamlit-shadcn-ui: shadcn/ui components for Streamlit, shown as a dashboard with metric cards, a bar chart, a settings card with an open Select menu, and a data table" src="https://raw.githubusercontent.com/ObservedObserver/streamlit-shadcn-ui/main/docs/assets/readme/hero-light.png">
</picture>

# streamlit-shadcn-ui

[![PyPI - Version](https://img.shields.io/pypi/v/streamlit-shadcn-ui)](https://pypi.org/project/streamlit-shadcn-ui/)
![PyPI - Downloads](https://img.shields.io/pypi/dm/streamlit-shadcn-ui)
[![Streamlit App](https://static.streamlit.io/badges/streamlit_badge_black_white.svg)](https://shadcn.streamlit.app/)

shadcn components for Streamlit, implemented on Streamlit Components V2.

The 1.x package uses checked-in shadcn source backed by
Base UI, React 19, Tailwind CSS 4, and Streamlit's isolated Shadow DOM runtime.
Components render without an iframe. Anchored and modal overlays stay in their
own component ShadowRoot and use the browser top layer, so Select, Combobox,
Dropdown Menu, Popover, Hover Card, Date Picker, Alert Dialog, and Elements
Dialog, Sheet, or Tooltip are not clipped by the Streamlit layout.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ObservedObserver/streamlit-shadcn-ui/main/docs/assets/readme/rendering-dark.png">
  <img alt="Comparison: in 0.x an iframe clips an open Select menu; in 1.x the component mounts in a ShadowRoot and the menu opens in the browser top layer above the next Streamlit element" src="https://raw.githubusercontent.com/ObservedObserver/streamlit-shadcn-ui/main/docs/assets/readme/rendering-light.png">
</picture>

## Installation

```sh
pip install streamlit-shadcn-ui
```

Python 3.10 or newer and Streamlit 1.60 or newer are required.

The component test suite runs on Streamlit 1.60.0 and 1.61.1 with Starlette
1.3.1. To use the tested Streamlit 1.60 configuration, install all three
packages together.

```sh
pip install "streamlit==1.60.0" "starlette==1.3.1" "streamlit-shadcn-ui==1.6.0"
```

During 1.5.0 acceptance, Streamlit 1.60.0 intermittently failed to serve
component assets with Starlette 1.10.0. The same tests passed with Starlette
1.3.1. See the [host compatibility findings](docs/p0-iteration-acceptance.md).

## Quick start

```python
import streamlit as st
import streamlit_shadcn_ui as ui

fruit = ui.select(
    "Fruit",
    ["Apple", "Banana", "Orange"],
    value="Banana",
)

enabled = ui.switch("Enable notifications", value=True)

if ui.button("Save", variant="default"):
    st.write({"fruit": fruit, "enabled": enabled})
```

`key` is optional for ordinary calls. Add a stable key when components are
created from a loop, can be reordered, or need identity that survives changes
to their other arguments:

```python
for project in projects:
    ui.checkbox(project.name, key=f"project_{project.id}")
```

Choice components return the original Python values rather than their display
labels. Use `format_func`, `Choice`, or `MenuItem` to customize presentation
without changing the returned value.

## Components

- Choice and action: `select`, `combobox`, `dropdown_menu`, `radio_group`,
  `button`, `link_button`, `breadcrumb`, `pagination`
- Inputs: `checkbox`, `input`, `input_group`, `number_input`, `textarea`,
  `input_otp`, `slider`, `switch`, `toggle`, `toggle_group`
- Date and navigation: `calendar`, `date_picker`, `tabs`, `accordion`,
  `collapsible`
- Overlays: `popover`, `hover_card`, `alert_dialog`; Elements also provides
  Dialog, Sheet, and Tooltip composition
- Display: `alert`, `avatar`, `badge`, `badges`, `card`, `metric_card`,
  `aspect_ratio`, `progress`, `scroll_area`, `separator`, `skeleton`, `table`
- Records: `data_table` adds local sorting, search, pagination, column
  visibility, stable row selection, and one-shot row actions
- Composition: `elements` creates one nested, stateful React tree from typed
  Card, Button Group, Dialog, Sheet, Empty, Field, Item, Avatar, Tooltip,
  Spinner, Tabs, Accordion, Collapsible, Scroll Area, layout, content, input,
  choice, and action nodes
- Charts: `line_chart`, `area_chart`, `bar_chart`, `pie_chart`, `radar_chart`,
  `radial_chart` accept records or DataFrames with native shadcn tooltips and
  legends. The [Charts guide](docs/components/charts.md) includes data limits.

```python
with ui.elements(key="settings") as el:
    with el.card(key="account"):
        with el.card_header():
            el.heading("Account")
            el.text("Manage your preferences.", variant="muted")
        with el.card_content():
            email = el.input("Email", key="email")
        with el.card_footer():
            save = el.button("Save", key="save", stretch=True)

st.write(email.value, save.clicked)
```

See the [Elements documentation](docs/components/elements.md), the
[V2 technical assessment](docs/elements-v2-technical-assessment.md), and the
[independent shadcn homepage-card use case](pages/Elements.py).
Version 1.5.0 introduced nested
[Elements containers](docs/components/elements.md#nested-panels-and-scroll-regions),
[Item](docs/components/item.md), [Sheet](docs/components/sheet.md), and
[Data Table](docs/components/data_table.md). The records example combines a
Data Table with a Sheet editor and saves edits back to the table. Data Table
supports up to 1,000 local rows and remains a standalone widget. See the
[composition matrix](docs/elements-support-matrix.md) for widget and Elements
support.
Version 1.6.0 adds `open_request` to Sheet so a row action can open an
editor directly. Elements now supports static tables and all six chart
families. A two-step report form shows how to keep a draft while moving
between steps. See the [record editor](pages/DataTable.py),
[chart and table tabs](pages/Charts.py), and [report setup form](pages/ReportSetup.py).
Release changes are recorded in the [changelog](CHANGELOG.md) and the
[1.6.0 release notes](docs/releases/1.6.0.md).

The documentation app uses [Home.py](Home.py) as its explicit router. Its
[product homepage](site_pages/Homepage.py), interactive
[Playground](site_pages/Playground.py), and [component pages](pages) are
executable documentation for the complete catalog.

## Architecture

The production component path is deliberately kept recognizable and
upgradable:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ObservedObserver/streamlit-shadcn-ui/main/docs/assets/readme/architecture-dark.png">
  <img alt="Architecture: Python API, then the Streamlit Components V2 adapter, then the owned generated shadcn component, then the Base UI behavior primitive; the selected value returns to Python on rerun" src="https://raw.githubusercontent.com/ObservedObserver/streamlit-shadcn-ui/main/docs/assets/readme/architecture-light.png">
</picture>

shadcn owns the component palette, radius, typography, focus rings, and
interaction styling. Streamlit provides the surrounding light/dark color
scheme, language, and direction. The package does not restyle shadcn to look
like Streamlit.

Ordinary helper calls are independently isolated V2 components. Precomposed
helpers such as Card, Popover, and Collapsible accept documented text or data
arguments. `ui.elements` is the opt-in aggregate path: its complete typed tree
is rendered in one V2 root. Neither path accepts native Streamlit elements as
React children.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ObservedObserver/streamlit-shadcn-ui/main/docs/assets/readme/composition-dark.png">
  <img alt="Two composition paths: each helper call mounts its own ShadowRoot and can sit between native Streamlit elements; ui.elements renders a nested Card with header, fields, and footer as one React tree in one ShadowRoot" src="https://raw.githubusercontent.com/ObservedObserver/streamlit-shadcn-ui/main/docs/assets/readme/composition-light.png">
</picture>

See the [1.0 API decision](docs/adr/011-v2-1.0-python-api.md),
[architecture plan](docs/v2-production-migration-plan.md), and
[V1-to-1.0 migration guide](docs/v2-compatibility-matrix.md) for the detailed
contracts.

## Migrating from 0.1.x

The 1.0 package root is the V2 API. The V1 iframe implementation and
`streamlit_shadcn_ui.v1` compatibility namespace are not shipped. Applications
that cannot migrate yet should remain on the last 0.1.x release.

The most common source changes are:

- `button(text=...)` becomes `button(label=...)`;
- grouped V1 checkboxes become ordinary composition of scalar checkboxes;
- `with ui.card(...)` becomes Streamlit layout around a declarative Card;
- low-level trigger/content helpers and experimental `element()` trees are
  removed;
- component return values and callbacks replace reliance on raw session-state
  transport dictionaries.

The full mapping is in the
[compatibility matrix](docs/v2-compatibility-matrix.md).

## Development

Follow the repository's `AGENTS.md`. Changes to shadcn default styles, including
overrides in adapters or documentation CSS, require explicit user permission.

Use Node 22.20.0 and the pnpm version pinned in the frontend manifest.

```sh
./scripts/frontend_v2.sh            # watch the V2 frontend build
./scripts/dev.sh                    # run the documentation app
./scripts/verify_v2_release_source.sh
python3 -m unittest discover -s tests/v2
```

Pull requests and pushes to `main` run Python tests on Streamlit 1.60.0 and
1.61.1. CI also rebuilds the checked-in frontend, checks the wheel and source
archive, and exercises the record editor, chart and table tabs, and two-step
report setup in Chromium. See the [Components workflow](.github/workflows/components.yml).

The Python implementation lives in `streamlit_shadcn_ui/v2`, generated and
adapted frontend source in `streamlit_shadcn_ui/frontend_v2`, and release
assets in `streamlit_shadcn_ui/frontend_v2/dist`.

The README illustrations in `docs/assets/readme` are rendered from the HTML
scenes in `docs/assets/readme/src`. Components in those scenes use the class
strings of the generated shadcn source inside a ShadowRoot that loads the built
package stylesheet. After `pnpm build`, regenerate the light and dark images:

```sh
cd streamlit_shadcn_ui/frontend_v2
node scripts/render-readme-assets.mjs
```

## References

- [Streamlit](https://streamlit.io/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Base UI](https://base-ui.com/)

## License

MIT. See [LICENSE](LICENSE).
