import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { TableEnvelope } from "@/protocol/schema"

type TableViewProps = {
  envelope: TableEnvelope
  embedded?: boolean
}

const alignmentClasses = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const

export function TableView({ envelope, embedded = false }: TableViewProps) {
  return (
    <div
      className={embedded ? undefined : "overflow-auto rounded-lg border"}
      data-ssui-component="table"
      data-testid="ssui-v2-table"
      style={{
        overflow: embedded && envelope.props.maxHeight !== null ? "auto" : undefined,
        maxHeight:
          envelope.props.maxHeight === null
            ? undefined
            : envelope.props.maxHeight,
      }}
    >
      <Table>
        {envelope.props.caption !== null ? (
          <TableCaption>{envelope.props.caption}</TableCaption>
        ) : null}
        <TableHeader>
          <TableRow>
            {envelope.props.columns.map((column) => (
              <TableHead
                className={embedded ? undefined : alignmentClasses[column.align]}
                key={column.key}
                scope="col"
              >
                {column.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {envelope.props.rows.map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              {envelope.props.columns.map((column, columnIndex) => (
                <TableCell
                  className={embedded ? undefined : alignmentClasses[column.align]}
                  key={`${rowIndex}-${column.key}`}
                >
                  {row[columnIndex] === null
                    ? ""
                    : String(row[columnIndex])}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
