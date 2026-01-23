// In-memory storage for participants (replace with database in production)
let participants = [];
let nextId = 1;

export const listParticipants = async (req, res) => {
  try {
    const { order_by } = req.query;
    
    let sorted = [...participants];
    
    // Sort by created_date (descending by default)
    if (order_by === '-created_date') {
      sorted.sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
    } else if (order_by === 'created_date') {
      sorted.sort((a, b) => new Date(a.created_date) - new Date(b.created_date));
    }
    
    res.json(sorted);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching participants', error: error.message });
  }
};

export const getParticipant = async (req, res) => {
  try {
    const { id } = req.params;
    const participant = participants.find(p => p.id === parseInt(id));
    
    if (!participant) {
      return res.status(404).json({ message: 'Participant not found' });
    }
    
    res.json(participant);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching participant', error: error.message });
  }
};

export const createParticipant = async (req, res) => {
  try {
    const participantData = {
      id: nextId++,
      ...req.body,
      created_date: new Date().toISOString(),
      updated_date: new Date().toISOString()
    };
    
    participants.push(participantData);
    res.status(201).json(participantData);
  } catch (error) {
    res.status(500).json({ message: 'Error creating participant', error: error.message });
  }
};

export const updateParticipant = async (req, res) => {
  try {
    const { id } = req.params;
    const index = participants.findIndex(p => p.id === parseInt(id));
    
    if (index === -1) {
      return res.status(404).json({ message: 'Participant not found' });
    }
    
    participants[index] = {
      ...participants[index],
      ...req.body,
      id: parseInt(id),
      updated_date: new Date().toISOString()
    };
    
    res.json(participants[index]);
  } catch (error) {
    res.status(500).json({ message: 'Error updating participant', error: error.message });
  }
};

export const deleteParticipant = async (req, res) => {
  try {
    const { id } = req.params;
    const index = participants.findIndex(p => p.id === parseInt(id));
    
    if (index === -1) {
      return res.status(404).json({ message: 'Participant not found' });
    }
    
    participants.splice(index, 1);
    res.json({ message: 'Participant deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting participant', error: error.message });
  }
};
