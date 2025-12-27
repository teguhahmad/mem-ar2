import { useState, useEffect } from 'react';
import { supabase, AITool } from '../lib/supabase';
import { X, Plus, Edit2, Trash2, Eye, EyeOff } from 'lucide-react';

interface AdminPageProps {
  onClose: () => void;
  isAuthenticated: boolean;
}

export default function AdminPage({ onClose, isAuthenticated }: AdminPageProps) {
  const [tools, setTools] = useState<AITool[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<AITool> | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    fetchAllTools();
  }, []);

  async function fetchAllTools() {
    try {
      const { data, error } = await supabase
        .from('ai_tools')
        .select('*')
        .order('order_index', { ascending: true });

      if (error) throw error;
      setTools(data || []);
    } catch (error) {
      console.error('Error fetching tools:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleToggleActive(tool: AITool) {
    try {
      const { error } = await supabase
        .from('ai_tools')
        .update({ is_active: !tool.is_active })
        .eq('id', tool.id);

      if (error) throw error;
      setTools(tools.map(t => t.id === tool.id ? { ...t, is_active: !t.is_active } : t));
    } catch (error) {
      console.error('Error updating tool:', error);
    }
  }

  async function handleToggleMaintenance(tool: AITool) {
    try {
      const { error } = await supabase
        .from('ai_tools')
        .update({ is_maintenance: !tool.is_maintenance })
        .eq('id', tool.id);

      if (error) throw error;
      setTools(tools.map(t => t.id === tool.id ? { ...t, is_maintenance: !t.is_maintenance } : t));
    } catch (error) {
      console.error('Error updating tool:', error);
    }
  }

  async function handleDelete(id: string) {
    if (confirm('Yakin ingin menghapus tool ini?')) {
      try {
        const { error } = await supabase
          .from('ai_tools')
          .delete()
          .eq('id', id);

        if (error) throw error;
        setTools(tools.filter(t => t.id !== id));
      } catch (error) {
        console.error('Error deleting tool:', error);
      }
    }
  }

  async function handleSave() {
    if (!formData) return;

    if (!formData.title || !formData.description || !formData.tool_url) {
      setSaveError('Title, description, dan tool URL wajib diisi');
      return;
    }

    setSaving(true);
    setSaveError('');

    try {
      if (editingId) {
        const { error } = await supabase
          .from('ai_tools')
          .update(formData)
          .eq('id', editingId);

        if (error) throw error;
        setTools(tools.map(t => t.id === editingId ? { ...t, ...formData } : t));
      } else {
        const { data, error } = await supabase
          .from('ai_tools')
          .insert([formData])
          .select();

        if (error) throw error;
        if (data) setTools([...tools, ...data]);
      }

      setEditingId(null);
      setFormData(null);
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Gagal menyimpan tool';
      setSaveError(errorMsg);
      console.error('Error saving tool:', error);
    } finally {
      setSaving(false);
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
          <h2 className="text-2xl font-bold mb-6">Admin Access</h2>
          <p className="text-gray-600 mb-6">Tidak ada akses admin untuk halaman ini.</p>
          <button
            onClick={onClose}
            className="w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800 transition"
          >
            Tutup
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold">Admin - Manage Tools</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <>
              <button
                onClick={() => {
                  setEditingId(null);
                  setFormData({ title: '', description: '', tool_url: '', video_url: '', category: 'General', is_active: true, is_maintenance: false, order_index: tools.length });
                }}
                className="mb-6 flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                <Plus className="w-4 h-4" />
                Add New Tool
              </button>

              {formData && (
                <div className="mb-8 p-4 bg-gray-50 rounded-lg border">
                  <h3 className="font-bold mb-4">{editingId ? 'Edit Tool' : 'New Tool'}</h3>
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Title *"
                      value={formData.title || ''}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg"
                      required
                    />
                    <textarea
                      placeholder="Description *"
                      value={formData.description || ''}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg"
                      rows={3}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Tool URL *"
                      value={formData.tool_url || ''}
                      onChange={(e) => setFormData({ ...formData, tool_url: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Video URL (optional)"
                      value={formData.video_url || ''}
                      onChange={(e) => setFormData({ ...formData, video_url: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                    <input
                      type="text"
                      placeholder="Category"
                      value={formData.category || ''}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                    <input
                      type="number"
                      placeholder="Order Index"
                      value={formData.order_index || 0}
                      onChange={(e) => setFormData({ ...formData, order_index: parseInt(e.target.value) })}
                      className="w-full px-3 py-2 border rounded-lg"
                    />

                    {saveError && (
                      <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
                        {saveError}
                      </div>
                    )}

                    <div className="flex gap-2">
                      <button
                        onClick={handleSave}
                        disabled={saving}
                        className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition disabled:bg-green-400"
                      >
                        {saving ? 'Saving...' : 'Save'}
                      </button>
                      <button
                        onClick={() => {
                          setEditingId(null);
                          setFormData(null);
                          setSaveError('');
                        }}
                        disabled={saving}
                        className="flex-1 bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500 transition disabled:bg-gray-300"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                {tools.map((tool) => (
                  <div key={tool.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex-1">
                      <h4 className="font-semibold">{tool.title}</h4>
                      <p className="text-sm text-gray-600">{tool.description?.substring(0, 60)}...</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleActive(tool)}
                        className={`p-2 rounded-lg transition ${tool.is_active ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}
                        title={tool.is_active ? 'Active' : 'Inactive'}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleToggleMaintenance(tool)}
                        className={`p-2 rounded-lg transition ${tool.is_maintenance ? 'bg-yellow-100 text-yellow-600' : 'bg-gray-100 text-gray-400'}`}
                        title={tool.is_maintenance ? 'Maintenance' : 'Normal'}
                      >
                        <EyeOff className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          setEditingId(tool.id);
                          setFormData(tool);
                        }}
                        className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(tool.id)}
                        className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
