// Resident type definition
export interface Resident {
  id: string
  name: string
  email: string
  phone: string
  phase: number
  block: number
  lot: number
  status: "active" | "inactive"
  moveInDate: string
}

// Sample residents data
export const sampleResidents: Resident[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@email.com",
    phone: "091234567890",
    phase: 1,
    block: 21,
    lot: 8,
    status: "active",
    moveInDate: "2024-01-15",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane.smith@email.com",
    phone: "091234567892",
    phase: 2,
    block: 43,
    lot: 17,
    status: "active",
    moveInDate: "2024-02-01",
  },
  {
    id: "3",
    name: "Bob Johnson",
    email: "bob.johnson@email.com",
    phone: "091234567892",
    phase: 2,
    block: 1,
    lot: 303,
    status: "inactive",
    moveInDate: "2023-12-01",
  },
]
