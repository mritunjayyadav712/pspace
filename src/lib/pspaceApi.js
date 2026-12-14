import { supabase } from './supabase'

export async function fetchTodos() {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: true })
  if (error) throw error
  return data || []
}

export async function createTodo({ userId, title, priority = 'Medium' }) {
  const { data, error } = await supabase
    .from('todos')
    .insert({
      user_id: userId,
      title,
      priority,
      is_completed: false,
    })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function toggleTodoCompletion(id, isCompleted) {
  const { data, error } = await supabase
    .from('todos')
    .update({ is_completed: isCompleted })
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function removeTodo(id) {
  const { error } = await supabase.from('todos').delete().eq('id', id)
  if (error) throw error
}

export async function fetchItems() {
  const { data, error } = await supabase
    .from('items')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}

export async function createItem({
  userId,
  category,
  title,
  image_url,
  status,
  price,
  link,
  notes,
}) {
  const { data, error } = await supabase
    .from('items')
    .insert({
      user_id: userId,
      category,
      title,
      image_url: image_url || null,
      status: status || 'Pending',
      price: price || null,
      link: link || null,
      notes: notes || null,
    })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateItem(id, updates) {
  const { data, error } = await supabase
    .from('items')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function removeItem(id) {
  const { error } = await supabase.from('items').delete().eq('id', id)
  if (error) throw error
}
