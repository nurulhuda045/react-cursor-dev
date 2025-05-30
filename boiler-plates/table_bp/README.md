# React Table Component

A modern, reusable table component with sorting capabilities, responsive design, and customizable styling.

## Features

- Configurable column sorting
- Responsive design for all screen sizes
- Hover effects on rows
- Optional zebra pattern styling
- Shadow effects for better visibility
- Modern design with custom CSS
- Fully customizable and reusable

## Components

The table is built using the following components:

- `Table`: The main container component
- `TableHeader`: Header section of the table
- `TableHeaderCell`: Individual header cells with sorting capability
- `TableBody`: Body section of the table
- `TableRow`: Individual rows
- `TableCell`: Individual cells

## Usage

```jsx
import {
  Table,
  TableHeader,
  TableHeaderCell,
  TableBody,
  TableRow,
  TableCell
} from './Table';

// Example usage
<Table zebraPattern>
  <TableHeader>
    <TableHeaderCell sortable onSort={() => handleSort('name')}>
      Name
    </TableHeaderCell>
    <TableHeaderCell sortable onSort={() => handleSort('age')}>
      Age
    </TableHeaderCell>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>John Doe</TableCell>
      <TableCell>30</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## Props

### Table
- `zebraPattern` (boolean): Enable/disable zebra pattern styling
- `className` (string): Additional CSS classes

### TableHeaderCell
- `sortable` (boolean): Enable/disable sorting
- `onSort` (function): Callback function for sorting
- `sortDirection` (string): Current sort direction ('asc' or 'desc')
- `className` (string): Additional CSS classes

### TableRow
- `className` (string): Additional CSS classes

### TableCell
- `className` (string): Additional CSS classes

## Styling

The component uses custom CSS for styling. You can override the default styles by:

1. Modifying the `Table.css` file
2. Using the `className` prop to add custom classes
3. Using CSS specificity to override specific styles

## Example

See `TableExample.jsx` for a complete example of how to use the table component with sorting functionality. 