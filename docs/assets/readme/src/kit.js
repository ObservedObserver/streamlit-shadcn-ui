// Markup helpers for the README illustrations.
//
// Every class string below is copied verbatim from the generated shadcn
// source in streamlit_shadcn_ui/frontend_v2/src/components/ui (base-nova,
// neutral). The illustrations mount this markup inside a real ShadowRoot that
// loads the compiled package stylesheet, so components render with the same
// defaults as the shipped package. Do not add cosmetic classes here; keep
// layout in the surrounding scene instead.
;(function () {
  // Same as cn() in src/lib/utils.ts: later classes win through tailwind-merge.
  const cx = (...parts) => {
    const joined = parts.filter(Boolean).join(" ")
    if (!window.twMerge) throw new Error("tailwind-merge was not injected")
    return window.twMerge(joined)
  }
  const esc = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")

  // --- icons (lucide, filled in by the render script) ----------------------
  function icon(name, extra) {
    const nodes = (window.__LUCIDE__ || {})[name]
    if (!nodes) throw new Error(`Missing lucide icon: ${name}`)
    const body = nodes
      .map(([tag, attrs]) => {
        const a = Object.entries(attrs)
          .filter(([k]) => k !== "key")
          .map(([k, v]) => `${k}="${esc(v)}"`)
          .join(" ")
        return `<${tag} ${a}></${tag}>`
      })
      .join("")
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cx("lucide lucide-" + name, extra)}" aria-hidden="true">${body}</svg>`
  }

  // --- button.tsx ----------------------------------------------------------
  const buttonBase =
    "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
  const buttonVariant = {
    default: "bg-primary text-primary-foreground hover:bg-primary/80",
    outline:
      "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
    secondary:
      "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
    ghost:
      "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
    destructive:
      "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
    link: "text-primary underline-offset-4 hover:underline",
  }
  const buttonSize = {
    default:
      "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
    xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
    sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
    lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
    icon: "size-8",
    "icon-sm":
      "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
  }
  function button(label, { variant = "default", size = "default", iconStart, iconEnd, stretch = false } = {}) {
    const start = iconStart ? icon(iconStart).replace("<svg ", '<svg data-icon="inline-start" ') : ""
    const end = iconEnd ? icon(iconEnd).replace("<svg ", '<svg data-icon="inline-end" ') : ""
    return `<button type="button" data-slot="button" class="${cx(buttonBase, buttonVariant[variant], buttonSize[size], stretch && "w-full")}">${start}${label}${end}</button>`
  }

  // --- badge.tsx -----------------------------------------------------------
  const badgeBase =
    "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!"
  const badgeVariant = {
    default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
    secondary: "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
    destructive:
      "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
    outline: "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
  }
  function badge(label, variant = "default", iconStart) {
    const start = iconStart ? icon(iconStart).replace("<svg ", '<svg data-icon="inline-start" ') : ""
    return `<span data-slot="badge" class="${cx(badgeBase, badgeVariant[variant])}">${start}${label}</span>`
  }

  // --- card.tsx ------------------------------------------------------------
  const cardRoot =
    "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl bg-card py-(--card-spacing) text-sm text-card-foreground ring-1 ring-foreground/10 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl"
  const cardHeader =
    "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)"
  const cardTitle =
    "cn-font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm"
  const cardDescription = "text-sm text-muted-foreground"
  const cardAction = "col-start-2 row-span-2 row-start-1 self-start justify-self-end"
  const cardContent = "px-(--card-spacing)"
  const cardFooter = "flex items-center rounded-b-xl border-t bg-muted/50 p-(--card-spacing)"
  function card({ title, description, action, content, footer, size = "default", footerClass, fill = false } = {}) {
    const header =
      title || description || action
        ? `<div data-slot="card-header" class="${cardHeader}">${
            title ? `<div data-slot="card-title" class="${cardTitle}">${title}</div>` : ""
          }${description ? `<div data-slot="card-description" class="${cardDescription}">${description}</div>` : ""}${
            action ? `<div data-slot="card-action" class="${cardAction}">${action}</div>` : ""
          }</div>`
        : ""
    const body = content ? `<div data-slot="card-content" class="${cardContent}">${content}</div>` : ""
    const foot = footer
      ? `<div data-slot="card-footer" class="${cx(cardFooter, footerClass)}">${footer}</div>`
      : ""
    // `fill` stretches the card to its grid cell (layout only).
    return `<div data-slot="card" data-size="${size}" class="${fill ? cx(cardRoot, "h-full") : cardRoot}">${header}${body}${foot}</div>`
  }

  // components/streamlit/card.tsx — MetricCardView, variant="dashboard".
  // CardTitle classes are the tailwind-merge result of the adapter's cn() call.
  function metricCard({ label, value, delta, description }) {
    return `<div data-slot="card" data-size="default" data-ssui-component="metric_card" class="${cx(cardRoot, "@container/card")}">
      <div data-slot="card-header" class="${cardHeader}">
        <div data-slot="card-description" class="${cardDescription}">${label}</div>
        <div data-slot="card-title" class="${cx(cardTitle, "text-2xl font-semibold tabular-nums @[250px]/card:text-3xl")}">${value}</div>
        ${delta ? `<div data-slot="card-action" class="${cardAction}">${badge(delta, "outline")}</div>` : ""}
      </div>
      ${
        description
          ? `<div data-slot="card-footer" class="${cx(cardFooter, "flex-col items-start gap-1.5 text-sm")}"><div class="text-muted-foreground">${description}</div></div>`
          : ""
      }
    </div>`
  }

  // --- switch.tsx ----------------------------------------------------------
  const switchRoot =
    "peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent transition-all outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px] dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:bg-primary data-unchecked:bg-input dark:data-unchecked:bg-input/80 data-disabled:cursor-not-allowed data-disabled:opacity-50"
  const switchThumb =
    "pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] dark:data-checked:bg-primary-foreground group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0 dark:data-unchecked:bg-foreground"
  function switchControl(checked = true, size = "default") {
    const state = checked ? "data-checked" : "data-unchecked"
    return `<span role="switch" aria-checked="${checked}" data-slot="switch" data-size="${size}" ${state} class="${switchRoot}"><span data-slot="switch-thumb" ${state} class="${switchThumb}"></span></span>`
  }

  // --- checkbox.tsx --------------------------------------------------------
  const checkboxRoot =
    "peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input transition-colors outline-none group-has-disabled/field:opacity-50 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground dark:data-checked:bg-primary"
  function checkbox(checked = true) {
    const state = checked ? "data-checked" : "data-unchecked"
    const indicator = checked
      ? `<span data-slot="checkbox-indicator" class="grid place-content-center text-current transition-none [&>svg]:size-3.5">${icon("check")}</span>`
      : ""
    return `<span role="checkbox" aria-checked="${checked}" data-slot="checkbox" ${state} class="${checkboxRoot}">${indicator}</span>`
  }

  // --- label.tsx -----------------------------------------------------------
  const labelClass =
    "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
  function label(text) {
    return `<label data-slot="label" class="${labelClass}">${text}</label>`
  }

  // --- field.tsx ---------------------------------------------------------
  // The Streamlit adapters wrap controls in Field + FieldLabel: vertical for
  // input/select (label first), horizontal for switch/checkbox (control first).
  const fieldBase = "group/field flex w-full gap-2 data-[invalid=true]:text-destructive"
  const fieldOrientation = {
    vertical: "flex-col *:w-full [&>.sr-only]:w-auto",
    horizontal:
      "flex-row items-center has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
  }
  const fieldLabelClass = [
    "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50 has-data-checked:border-primary/30 has-data-checked:bg-primary/5 has-[>[data-slot=field]]:rounded-lg has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-muted/50 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-3 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50 *:data-[slot=field]:p-2.5 dark:has-data-checked:border-primary/20 dark:has-data-checked:bg-primary/10",
    "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col",
  ].join(" ")
  function field(text, control, orientation = "vertical") {
    const fieldLabel = `<label data-slot="field-label" class="${cx(labelClass, fieldLabelClass)}">${text}</label>`
    const inner = orientation === "horizontal" ? control + fieldLabel : fieldLabel + control
    return `<div role="group" data-slot="field" data-orientation="${orientation}" class="${cx(fieldBase, fieldOrientation[orientation])}">${inner}</div>`
  }

  // --- input.tsx -----------------------------------------------------------
  const inputClass =
    "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"
  function input({ value = "", placeholder = "" } = {}) {
    return `<input data-slot="input" class="${inputClass}" value="${esc(value)}" placeholder="${esc(placeholder)}" />`
  }

  // --- select.tsx ----------------------------------------------------------
  const selectTriggerClass =
    "flex w-fit items-center justify-between gap-1.5 rounded-lg border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
  const selectContentClass =
    "cn-menu-target cn-menu-translucent relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95"
  const selectItemClass =
    "relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2"
  function selectTrigger(value, { open = false, size = "default" } = {}) {
    // components/streamlit/select.tsx passes className="w-full"; tailwind-merge
    // resolves that against the generated "w-fit".
    const classes = cx(selectTriggerClass, "w-full")
    return `<button type="button" data-slot="select-trigger" data-size="${size}" ${open ? 'aria-expanded="true" data-popup-open' : ""} class="${classes}"><span data-slot="select-value" class="flex flex-1 text-left">${value}</span>${icon("chevron-down", "pointer-events-none size-4 text-muted-foreground")}</button>`
  }
  function selectContent(items, { selected = 0, highlighted = -1, width } = {}) {
    const rows = items
      .map(
        (item, i) =>
          `<div role="option" tabindex="-1" data-slot="select-item" ${i === highlighted ? "data-highlighted data-ssui-focus" : ""} ${i === selected ? 'aria-selected="true" data-selected' : ""} class="${selectItemClass}"><span class="flex flex-1 shrink-0 gap-2 whitespace-nowrap">${item}</span>${
            i === selected
              ? `<span class="pointer-events-none absolute right-2 flex size-4 items-center justify-center">${icon("check", "pointer-events-none")}</span>`
              : ""
          }</div>`
      )
      .join("")
    const style = width ? ` style="--anchor-width:${width}px"` : ""
    return `<div role="listbox" data-slot="select-content" data-open data-side="bottom"${style} class="${selectContentClass}"><div data-slot="select-group" class="scroll-my-1 p-1">${rows}</div></div>`
  }

  // --- tabs.tsx ------------------------------------------------------------
  const tabsListClass =
    "group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none"
  const tabsTriggerClass = [
    "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent",
    "data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground",
    "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
  ].join(" ")
  function tabs(items, active = 0, variant = "default") {
    const triggers = items
      .map(
        (t, i) =>
          `<button type="button" role="tab" data-slot="tabs-trigger" ${i === active ? 'data-active aria-selected="true"' : ""} class="${tabsTriggerClass}">${t}</button>`
      )
      .join("")
    const listVariant = variant === "line" ? "gap-1 bg-transparent" : "bg-muted"
    return `<div data-slot="tabs" data-orientation="horizontal" data-horizontal class="group/tabs flex gap-2 data-horizontal:flex-col"><div role="tablist" data-slot="tabs-list" data-variant="${variant}" class="${cx(tabsListClass, listVariant)}">${triggers}</div></div>`
  }

  // --- progress.tsx / slider.tsx --------------------------------------------
  function progress(value) {
    return `<div data-slot="progress" role="progressbar" class="flex flex-wrap gap-3"><div data-slot="progress-track" class="relative flex h-1 w-full items-center overflow-x-hidden rounded-full bg-muted"><div data-slot="progress-indicator" class="h-full bg-primary transition-all" style="width:${value}%"></div></div></div>`
  }
  function slider(value) {
    return `<div data-slot="slider" data-horizontal class="data-horizontal:w-full data-vertical:h-full"><div data-horizontal class="relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-col"><div data-slot="slider-track" data-horizontal class="relative grow overflow-hidden rounded-full bg-muted select-none data-horizontal:h-1 data-horizontal:w-full data-vertical:h-full data-vertical:w-1"><div data-slot="slider-range" data-horizontal class="bg-primary select-none data-horizontal:h-full data-vertical:w-full" style="width:${value}%"></div></div><div data-slot="slider-thumb" class="relative block size-3 shrink-0 rounded-full border border-ring bg-white ring-ring/50 transition-[color,box-shadow] select-none after:absolute after:-inset-2 hover:ring-3 focus-visible:ring-3 focus-visible:outline-hidden active:ring-3 disabled:pointer-events-none disabled:opacity-50" style="position:absolute;left:calc(${value}% - 6px)"></div></div></div>`
  }

  // --- avatar.tsx ----------------------------------------------------------
  const avatarRoot =
    "group/avatar relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:border-border after:mix-blend-darken data-[size=lg]:size-10 data-[size=sm]:size-6 dark:after:mix-blend-lighten"
  function avatar(initials, size = "default") {
    return `<span data-slot="avatar" data-size="${size}" class="${avatarRoot}"><span data-slot="avatar-fallback" class="flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-xs">${initials}</span></span>`
  }
  function avatarGroup(list, size = "default") {
    return `<div data-slot="avatar-group" class="group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background">${list.map((i) => avatar(i, size)).join("")}</div>`
  }

  // --- alert.tsx -----------------------------------------------------------
  const alertBase =
    "group/alert relative grid w-full gap-0.5 rounded-lg border px-2.5 py-2 text-left text-sm has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4"
  function alert({ title, description, iconName = "info" }) {
    return `<div role="alert" data-slot="alert" class="${cx(alertBase, "bg-card text-card-foreground")}">${icon(iconName)}<div data-slot="alert-title" class="font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground">${title}</div><div data-slot="alert-description" class="text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4">${description}</div></div>`
  }

  // --- table.tsx -----------------------------------------------------------
  function table(head, rows) {
    const th = head
      .map(
        (h) =>
          `<th data-slot="table-head" class="h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0">${h}</th>`
      )
      .join("")
    const tr = rows
      .map(
        (r) =>
          `<tr data-slot="table-row" class="border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted">${r
            .map(
              (c) =>
                `<td data-slot="table-cell" class="p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0">${c}</td>`
            )
            .join("")}</tr>`
      )
      .join("")
    return `<div data-slot="table-container" class="relative w-full overflow-x-auto"><table data-slot="table" class="w-full caption-bottom text-sm"><thead data-slot="table-header" class="[&_tr]:border-b"><tr data-slot="table-row" class="border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted">${th}</tr></thead><tbody data-slot="table-body" class="[&_tr:last-child]:border-0">${tr}</tbody></table></div>`
  }

  // --- separator.tsx -------------------------------------------------------
  function separator(orientation = "horizontal") {
    const flag = orientation === "horizontal" ? "data-horizontal" : "data-vertical"
    return `<div data-slot="separator" ${flag} class="shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch"></div>`
  }

  // --- bar chart -----------------------------------------------------------
  // A static SVG stand-in for the Recharts bar chart. It uses the package's
  // chart tokens and the muted grid/axis colors that shadcn charts use.
  function barChart(series, { height = 120, labels = [], colors = ["var(--chart-1)", "var(--chart-2)"] } = {}) {
    const n = series[0].length
    const max = Math.max(...series.flat()) * 1.1
    const w = 100 / n
    const gap = 1.2
    const bw = (w - gap * 2 - (series.length - 1) * 0.8) / series.length
    let bars = ""
    for (let i = 0; i < n; i++) {
      series.forEach((s, j) => {
        const h = (s[i] / max) * 100
        const x = i * w + gap + j * (bw + 0.8)
        bars += `<rect x="${x}%" y="${100 - h}%" width="${bw}%" height="${h}%" rx="3" fill="${colors[j]}"></rect>`
      })
    }
    const grid = [25, 50, 75]
      .map((y) => `<line x1="0" x2="100%" y1="${y}%" y2="${y}%" stroke="var(--border)" stroke-dasharray="3 3"></line>`)
      .join("")
    const axis = labels.length
      ? `<div class="flex text-xs text-muted-foreground" style="margin-top:6px">${labels
          .map((l) => `<div style="flex:1;text-align:center">${l}</div>`)
          .join("")}</div>`
      : ""
    return `<div><svg width="100%" height="${height}" style="display:block;overflow:visible">${grid}${bars}</svg>${axis}</div>`
  }

  function areaChart(values, { height = 96, color = "var(--chart-2)" } = {}) {
    const max = Math.max(...values) * 1.15
    const pts = values.map((v, i) => [(i / (values.length - 1)) * 100, 100 - (v / max) * 100])
    const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ")
    const id = "g" + Math.random().toString(36).slice(2, 8)
    return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="${height}" style="display:block;overflow:visible"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stop-color="${color}" stop-opacity="0.8"></stop><stop offset="95%" stop-color="${color}" stop-opacity="0.1"></stop></linearGradient></defs><path d="${line} L100 100 L0 100 Z" fill="url(#${id})" fill-opacity="0.4"></path><path d="${line}" fill="none" stroke="${color}" stroke-width="2" vector-effect="non-scaling-stroke"></path></svg>`
  }

  // --- ShadowRoot island ---------------------------------------------------
  // <ui-root> attaches a ShadowRoot, loads the compiled package stylesheet,
  // and mirrors the theme attribute the Streamlit adapter sets on its host.
  class UiRoot extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return
      const theme = document.documentElement.dataset.theme || "light"
      this.dataset.theme = theme
      this.style.colorScheme = theme
      const root = this.attachShadow({ mode: "open" })
      const style = document.createElement("style")
      style.textContent = window.__SSUI_CSS__ || ""
      root.appendChild(style)
      const app = document.createElement("div")
      app.setAttribute("data-ssui-v2-app-root", "")
      if (this.hasAttribute("fill")) app.style.height = "100%"
      const source = this.querySelector("template")
      app.innerHTML = source ? source.innerHTML : ""
      root.appendChild(app)
      for (const el of root.querySelectorAll("[data-ssui-focus]")) el.focus({ preventScroll: true })
    }
  }

  function mount(selector, html) {
    const host = document.querySelector(selector)
    const template = document.createElement("template")
    template.innerHTML = html
    host.appendChild(template)
  }

  // Scene code that measures layout runs after web fonts settle; the render
  // script waits for html[data-ready] before taking the screenshot.
  const layoutQueue = []
  function layout(fn) {
    layoutQueue.push(fn)
  }
  window.addEventListener("load", async () => {
    await document.fonts.ready
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
    for (const fn of layoutQueue) fn()
    document.documentElement.dataset.ready = "1"
  })

  window.UI = {
    cx, esc, icon, button, badge, card, field, metricCard, switchControl, checkbox, label, input,
    selectTrigger, selectContent, tabs, progress, slider, avatar, avatarGroup, alert,
    table, separator, barChart, areaChart, mount, layout,
    define() {
      if (!customElements.get("ui-root")) customElements.define("ui-root", UiRoot)
    },
  }
  const params = new URLSearchParams(location.search)
  document.documentElement.dataset.theme = params.get("theme") === "dark" ? "dark" : "light"
})()
