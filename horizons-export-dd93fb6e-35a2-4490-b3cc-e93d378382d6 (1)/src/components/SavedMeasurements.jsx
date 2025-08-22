import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { Save, Trash2, Pencil, Check } from 'lucide-react';

const SavedMeasurements = ({ currentCalculatorValue }) => {
  const [saved, setSaved] = useState([]);
  const [note, setNote] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingNote, setEditingNote] = useState('');
  const { toast } = useToast();
  const inputRef = useRef(null);

  useEffect(() => {
    try {
      const savedMeasurements = JSON.parse(localStorage.getItem('savedMeasurements'));
      if (savedMeasurements) {
        setSaved(savedMeasurements);
      }
    } catch (error) {
      console.error('Failed to load saved measurements from localStorage', error);
      setSaved([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('savedMeasurements', JSON.stringify(saved));
    } catch (error) {
      console.error('Failed to save measurements to localStorage', error);
    }
  }, [saved]);

  useEffect(() => {
    if (editingId !== null && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editingId]);

  const handleSave = () => {
    if (currentCalculatorValue === '0' || !currentCalculatorValue.trim()) {
      toast({
        title: 'Cannot Save',
        description: 'Please enter a measurement before saving.',
        variant: 'destructive',
      });
      return;
    }

    const newMeasurement = {
      id: Date.now(),
      measurement: currentCalculatorValue,
      note: note.trim(),
    };

    setSaved(prev => [newMeasurement, ...prev]);
    setNote('');
    toast({
      title: 'Success!',
      description: 'Your measurement has been saved.',
    });
  };

  const handleDelete = (id) => {
    setSaved(prev => prev.filter(item => item.id !== id));
    toast({
      title: 'Deleted',
      description: 'The measurement has been removed.',
    });
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setEditingNote(item.note);
  };
  
  const handleUpdateNote = (id) => {
    setSaved(prev => prev.map(item =>
        item.id === id ? { ...item, note: editingNote.trim() } : item
    ));
    setEditingId(null);
    setEditingNote('');
    toast({
        title: 'Success!',
        description: 'Your note has been updated.',
    });
  };

  return (
    <div className="w-full max-w-md lg:max-w-lg mx-auto rounded-3xl p-6 shadow-2xl glass-effect mt-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Save className="text-yellow-400" />
          Saved Measurements
        </h2>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex gap-2">
          <Input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add an optional note..."
            className="bg-slate-800/70 border-slate-700 text-white placeholder:text-slate-500 focus:ring-yellow-500"
          />
          <Button onClick={handleSave} className="bg-green-500 hover:bg-green-600 text-slate-900 font-bold">
            <Save className="h-5 w-5" />
          </Button>
        </div>
        
        <div className="mt-4 bg-slate-900/50 rounded-lg p-4 min-h-[10rem] transition-all duration-300">
          {saved.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-slate-400">Your saved measurements will appear here.</p>
            </div>
          ) : (
            <ul className="space-y-2">
              <AnimatePresence>
                {saved.map((item) => (
                  <motion.li
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="flex justify-between items-center bg-slate-800/70 p-3 rounded-md"
                  >
                    <div className="flex flex-col flex-grow">
                      <span className="font-bold text-xl text-white">{item.measurement}</span>
                      {editingId === item.id ? (
                        <Input
                          ref={inputRef}
                          type="text"
                          value={editingNote}
                          onChange={(e) => setEditingNote(e.target.value)}
                          onBlur={() => handleUpdateNote(item.id)}
                          onKeyDown={(e) => { if (e.key === 'Enter') handleUpdateNote(item.id) }}
                          className="bg-slate-700/80 border-slate-600 text-white mt-1 h-8 text-sm"
                        />
                      ) : (
                        <span className="text-sm text-slate-400 italic">
                          {item.note || 'No note'}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center flex-shrink-0 ml-2">
                        {editingId === item.id ? (
                            <Button variant="ghost" size="icon" onClick={() => handleUpdateNote(item.id)} className="text-green-400 hover:text-green-500 hover:bg-green-500/10 h-8 w-8">
                                <Check className="h-5 w-5" />
                            </Button>
                        ) : (
                            <Button variant="ghost" size="icon" onClick={() => handleEdit(item)} className="text-slate-400 hover:text-yellow-400 hover:bg-yellow-500/10 h-8 w-8">
                                <Pencil className="h-4 w-4" />
                            </Button>
                        )}
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)} className="text-slate-400 hover:text-red-500 hover:bg-red-500/10 h-8 w-8">
                            <Trash2 className="h-5 w-5" />
                        </Button>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default SavedMeasurements;