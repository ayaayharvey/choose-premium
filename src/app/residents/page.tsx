"use client"

import * as React from "react"
import { Plus, Search, MoreHorizontal, Edit, Trash2, Upload, Download } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Resident, sampleResidents } from "./residents-list"

// Form validation schema
const residentSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone must be at least 10 characters"),
  phase: z.number().min(1, "Phase must be at least 1"),
  block: z.number().min(1, "Block must be at least 1"),
  lot: z.number().min(1, "Lot must be at least 1"),
  status: z.enum(["active", "inactive"]),
  moveInDate: z.string().min(1, "Move-in date is required"),
})

type ResidentFormData = z.infer<typeof residentSchema>

export default function ResidentsPage() {
  const [residents, setResidents] = React.useState<Resident[]>(sampleResidents)
  const [searchTerm, setSearchTerm] = React.useState("")
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  const [editingResident, setEditingResident] = React.useState<Resident | null>(null)
  const [isUploading, setIsUploading] = React.useState(false)
  const [isUploadDialogOpen, setIsUploadDialogOpen] = React.useState(false)
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  const form = useForm<ResidentFormData>({
    resolver: zodResolver(residentSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      phase: 1,
      block: 1,
      lot: 1,
      status: "active",
      moveInDate: "",
    },
  })

  // Filter residents based on search term
  const filteredResidents = residents.filter((resident) =>
    resident.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resident.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resident.phase.toString().includes(searchTerm) ||
    resident.block.toString().includes(searchTerm) ||
    resident.lot.toString().includes(searchTerm)
  )

  // Handle form submission
  const onSubmit = (data: ResidentFormData) => {
    if (editingResident) {
      // Update existing resident
      setResidents(prev =>
        prev.map(resident =>
          resident.id === editingResident.id
            ? { ...data, id: editingResident.id }
            : resident
        )
      )
    } else {
      // Add new resident
      const newResident: Resident = {
        ...data,
        id: Date.now().toString(),
      }
      setResidents(prev => [...prev, newResident])
    }
    
    form.reset()
    setIsDialogOpen(false)
    setEditingResident(null)
  }

  // Handle edit
  const handleEdit = (resident: Resident) => {
    setEditingResident(resident)
    form.reset({
      name: resident.name,
      email: resident.email,
      phone: resident.phone,
      phase: resident.phase,
      block: resident.block,
      lot: resident.lot,
      status: resident.status,
      moveInDate: resident.moveInDate,
    })
    setIsDialogOpen(true)
  }

  // Handle delete
  const handleDelete = (id: string) => {
    setResidents(prev => prev.filter(resident => resident.id !== id))
  }

  // Handle dialog close
  const handleDialogClose = () => {
    setIsDialogOpen(false)
    setEditingResident(null)
    form.reset()
  }

  // CSV parsing function
  const parseCSV = (csvText: string): Resident[] => {
    const lines = csvText.split('\n').filter(line => line.trim())
    const headers = lines[0].split(',').map(header => header.trim().toLowerCase())
    
    const residents: Resident[] = []
    
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(value => value.trim())
      
      if (values.length >= headers.length) {
        const resident: Resident = {
          id: Date.now().toString() + i, // Generate unique ID
          name: values[headers.indexOf('name')] || '',
          email: values[headers.indexOf('email')] || '',
          phone: values[headers.indexOf('phone')] || '',
          phase: parseInt(values[headers.indexOf('phase')]) || 1,
          block: parseInt(values[headers.indexOf('block')]) || 1,
          lot: parseInt(values[headers.indexOf('lot')]) || 1,
          status: (values[headers.indexOf('status')] || 'active') as 'active' | 'inactive',
          moveInDate: values[headers.indexOf('movedate')] || values[headers.indexOf('moveindate')] || new Date().toISOString().split('T')[0],
        }
        
        // Validate required fields
        if (resident.name && resident.email) {
          residents.push(resident)
        }
      }
    }
    
    return residents
  }

  // Handle CSV file upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (file.type !== 'text/csv' && !file.name.endsWith('.csv')) {
      alert('Please upload a CSV file')
      return
    }

    setIsUploading(true)
    const reader = new FileReader()
    
    reader.onload = (e) => {
      try {
        const csvText = e.target?.result as string
        const newResidents = parseCSV(csvText)
        
        if (newResidents.length > 0) {
          setResidents(prev => [...prev, ...newResidents])
          alert(`Successfully imported ${newResidents.length} residents`)
          setIsUploadDialogOpen(false)
        } else {
          alert('No valid residents found in the CSV file')
        }
      } catch (error) {
        alert('Error parsing CSV file. Please check the format.')
        console.error('CSV parsing error:', error)
      } finally {
        setIsUploading(false)
        if (fileInputRef.current) {
          fileInputRef.current.value = ''
        }
      }
    }
    
    reader.readAsText(file)
  }

  // Download CSV template
  const downloadTemplate = () => {
    const headers = ['name', 'email', 'phone', 'phase', 'block', 'lot', 'status', 'movedate']
    const sampleData = ['John Doe', 'john@example.com', '09123456789', '1', '1', '101', 'active', '2024-01-15']
    
    const csvContent = [headers, sampleData].map(row => row.join(',')).join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'residents-template.csv'
    link.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Residents</h1>
          <p className="text-muted-foreground">
            Manage building residents and their information
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            onClick={() => setIsUploadDialogOpen(true)}
            disabled={isUploading}
          >
            <Upload className="mr-2 h-4 w-4" />
            {isUploading ? "Uploading..." : "Bulk Upload"}
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleFileUpload}
            className="hidden"
          />
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => setEditingResident(null)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Resident
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {editingResident ? "Edit Resident" : "Add New Resident"}
              </DialogTitle>
              <DialogDescription>
                {editingResident
                  ? "Update the resident information below."
                  : "Enter the resident information below to add them to the system."
                }
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="john@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone</FormLabel>
                      <FormControl>
                        <Input placeholder="(555) 123-4567" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="phase"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phase</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="1" 
                            {...field}
                            onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="block"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Block</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="1" 
                            {...field}
                            onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lot"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Lot</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="101" 
                            {...field}
                            onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="moveInDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Move-in Date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status</FormLabel>
                      <FormControl>
                        <select
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          {...field}
                        >
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                        </select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={handleDialogClose}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    {editingResident ? "Update" : "Add"} Resident
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Bulk Upload Dialog */}
      <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Bulk Upload Residents</DialogTitle>
            <DialogDescription>
              Upload a CSV file to add multiple residents at once. Download the template to see the required format.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2 text-sm text-muted-foreground">
              <p><strong>Required columns:</strong> name, email, phone, phase, block, lot, status, movedate</p>
              <p><strong>Status values:</strong> active, inactive</p>
              <p><strong>Date format:</strong> YYYY-MM-DD (e.g., 2024-01-15)</p>
              <p><strong>Phase, Block, Lot:</strong> Must be numbers (e.g., 1, 21, 8)</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={downloadTemplate}>
                <Download className="mr-2 h-4 w-4" />
                Download Template
              </Button>
              <Button 
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
              >
                <Upload className="mr-2 h-4 w-4" />
                {isUploading ? "Uploading..." : "Upload CSV"}
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsUploadDialogOpen(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>


      <Card>
        <CardHeader>
          <CardTitle>Residents List</CardTitle>
          <CardDescription>
            A list of all residents in the building
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center py-4">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search residents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Move-in Date</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredResidents.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="h-24 text-center">
                      No residents found.
                    </TableCell>
                  </TableRow>
                ) : (
                  [...filteredResidents].reverse().map((resident) => (
                    <TableRow key={resident.id}>
                      <TableCell className="font-medium">{resident.name}</TableCell>
                      <TableCell>{resident.email}</TableCell>
                      <TableCell>{resident.phone}</TableCell>
                      <TableCell>PHASE {resident.phase} - BLK {resident.block} - LOT {resident.lot}</TableCell>
                      <TableCell>
                        <Badge variant={resident.status === "active" ? "default" : "secondary"}>
                          {resident.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {new Date(resident.moveInDate).toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleEdit(resident)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleDelete(resident.id)}
                              className="text-destructive"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
