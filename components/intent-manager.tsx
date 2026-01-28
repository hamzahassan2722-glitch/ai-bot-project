'use client'

import { useState, useEffect } from 'react'
import { Plus, Pencil, Trash2, Save, X, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { Intent } from '@/lib/types'

export function IntentManager() {
  const [intents, setIntents] = useState<Intent[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [editingIntent, setEditingIntent] = useState<Intent | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    patterns: '',
    responses: '',
  })

  useEffect(() => {
    fetchIntents()
  }, [])

  const fetchIntents = async () => {
    try {
      const response = await fetch('/api/intents')
      const data = await response.json()
      setIntents(data)
    } catch (error) {
      console.error('Failed to fetch intents:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async () => {
    const intentData = {
      name: formData.name.trim(),
      patterns: formData.patterns.split('\n').filter(p => p.trim()),
      responses: formData.responses.split('\n').filter(r => r.trim()),
    }

    try {
      if (editingIntent) {
        // Update existing intent
        await fetch('/api/intents', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingIntent.id, ...intentData }),
        })
      } else {
        // Create new intent
        await fetch('/api/intents', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(intentData),
        })
      }

      fetchIntents()
      closeDialog()
    } catch (error) {
      console.error('Failed to save intent:', error)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await fetch(`/api/intents?id=${id}`, { method: 'DELETE' })
      fetchIntents()
    } catch (error) {
      console.error('Failed to delete intent:', error)
    }
  }

  const openEditDialog = (intent: Intent) => {
    setEditingIntent(intent)
    setFormData({
      name: intent.name,
      patterns: intent.patterns.join('\n'),
      responses: intent.responses.join('\n'),
    })
    setIsDialogOpen(true)
  }

  const openCreateDialog = () => {
    setEditingIntent(null)
    setFormData({ name: '', patterns: '', responses: '' })
    setIsDialogOpen(true)
  }

  const closeDialog = () => {
    setIsDialogOpen(false)
    setEditingIntent(null)
    setFormData({ name: '', patterns: '', responses: '' })
  }

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex h-[400px] items-center justify-center">
          <Loader2 className="size-8 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="border-b">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Intent Manager</CardTitle>
            <CardDescription>Add, edit, and manage chatbot intents</CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={openCreateDialog}>
                <Plus className="mr-2 size-4" />
                Add Intent
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>{editingIntent ? 'Edit Intent' : 'Create Intent'}</DialogTitle>
                <DialogDescription>
                  {editingIntent ? 'Update the intent details below.' : 'Define a new intent with patterns and responses.'}
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-4 py-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">Intent Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g., greeting, help, farewell"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="patterns">Patterns (one per line)</Label>
                  <Textarea
                    id="patterns"
                    value={formData.patterns}
                    onChange={e => setFormData(prev => ({ ...prev, patterns: e.target.value }))}
                    placeholder="hello&#10;hi&#10;hey there"
                    rows={4}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="responses">Responses (one per line)</Label>
                  <Textarea
                    id="responses"
                    value={formData.responses}
                    onChange={e => setFormData(prev => ({ ...prev, responses: e.target.value }))}
                    placeholder="Hello! How can I help?&#10;Hi there! What can I do for you?"
                    rows={4}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={closeDialog}>
                  <X className="mr-2 size-4" />
                  Cancel
                </Button>
                <Button onClick={handleSubmit} disabled={!formData.name.trim()}>
                  <Save className="mr-2 size-4" />
                  {editingIntent ? 'Update' : 'Create'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex flex-col gap-3">
          {intents.map(intent => (
            <div
              key={intent.id}
              className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold capitalize">{intent.name}</h3>
                  <Badge variant="secondary">{intent.patterns.length} patterns</Badge>
                  <Badge variant="outline">{intent.responses.length} responses</Badge>
                </div>
                <div className="flex flex-wrap gap-1">
                  {intent.patterns.slice(0, 5).map(pattern => (
                    <Badge key={pattern} variant="secondary" className="text-xs">
                      {pattern}
                    </Badge>
                  ))}
                  {intent.patterns.length > 5 && (
                    <Badge variant="secondary" className="text-xs">
                      +{intent.patterns.length - 5} more
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => openEditDialog(intent)}>
                  <Pencil className="size-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleDelete(intent.id)}>
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
          ))}
          {intents.length === 0 && (
            <div className="py-8 text-center text-muted-foreground">
              No intents defined yet. Click "Add Intent" to create one.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
