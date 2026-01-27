import { supabase } from '../config/supabase.js';

const TABLE_NAME = 'participants';

export const listParticipants = async (req, res) => {
  try {
    const { order_by } = req.query;
    
    let query = supabase.from(TABLE_NAME).select('*');
    
    // Sort by created_date (descending by default)
    if (order_by === '-created_date') {
      query = query.order('created_date', { ascending: false });
    } else if (order_by === 'created_date') {
      query = query.order('created_date', { ascending: true });
    } else {
      // Default sort
      query = query.order('created_date', { ascending: false });
    }
    
    const { data, error } = await query;
    
    if (error) {
      throw error;
    }
    
    res.json(data || []);
  } catch (error) {
    console.error('Error fetching participants:', error);
    res.status(500).json({ message: 'Error fetching participants', error: error.message });
  }
};

export const getParticipant = async (req, res) => {
  try {
    const { id } = req.params;
    
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({ message: 'Participant not found' });
      }
      throw error;
    }
    
    res.json(data);
  } catch (error) {
    console.error('Error fetching participant:', error);
    res.status(500).json({ message: 'Error fetching participant', error: error.message });
  }
};

export const createParticipant = async (req, res) => {
  try {
    const participantData = {
      ...req.body,
      created_date: new Date().toISOString(),
      updated_date: new Date().toISOString()
    };
    
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .insert([participantData])
      .select()
      .single();
    
    if (error) {
      throw error;
    }
    
    res.status(201).json(data);
  } catch (error) {
    console.error('Error creating participant:', error);
    res.status(500).json({ message: 'Error creating participant', error: error.message });
  }
};

export const updateParticipant = async (req, res) => {
  try {
    const { id } = req.params;
    
    const updateData = {
      ...req.body,
      updated_date: new Date().toISOString()
    };
    
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .update(updateData)
      .eq('id', id)
      .select()
      .single();
    
    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({ message: 'Participant not found' });
      }
      throw error;
    }
    
    res.json(data);
  } catch (error) {
    console.error('Error updating participant:', error);
    res.status(500).json({ message: 'Error updating participant', error: error.message });
  }
};

export const deleteParticipant = async (req, res) => {
  try {
    const { id } = req.params;
    
    const { error } = await supabase
      .from(TABLE_NAME)
      .delete()
      .eq('id', id);
    
    if (error) {
      throw error;
    }
    
    res.json({ message: 'Participant deleted successfully' });
  } catch (error) {
    console.error('Error deleting participant:', error);
    res.status(500).json({ message: 'Error deleting participant', error: error.message });
  }
};
