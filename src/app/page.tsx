'use client'; import { useState } from 'react';
const AVATAR_TYPES = ['Virtual assistant/Guide', 'Game NPC', 'Brand ambassador', 'Therapeutic companion', 'Entertainment character', 'Fitness coach', 'Educator/Tutor', 'Social companion'];
const PERSONALITIES = ['Warm and empathetic', 'Witty and sarcastic', 'Professional and authoritative', 'Playful and mischievous', 'Mysterious and wise', 'Energetic and motivating', 'Calm andZen-like'];
const VISUAL_STYLES = ['Anime-inspired', 'Photorealistic', 'Low-poly stylized', 'Cel-shaded cartoon', 'Pixel art', 'Semi-realistic'];
const BACKSTORY_LENGTHS = ['Brief (1 paragraph)', 'Medium (3-5 paragraphs)', 'Detailed (full narrative)', 'Epic (multi-chapter)'];
const VOICE_PROFILES = ['Warm female, slight British', 'Deep male, authoritative', 'Youthful and energetic', 'Calm and melodic', 'Robotic/synthesized', 'Friendly American'];
export default function AvatarCharacterPage() {
  const [avatarType, setAvatarType] = useState(AVATAR_TYPES[0]); const [personality, setPersonality] = useState(PERSONALITIES[0]); const [visualStyle, setVisualStyle] = useState(VISUAL_STYLES[0]);
  const [backstoryLength, setBackstoryLength] = useState(BACKSTORY_LENGTHS[1]); const [abilities, setAbilities] = useState('Emotion recognition, multilingual, adaptive learning'); const [voiceProfile, setVoiceProfile] = useState(VOICE_PROFILES[0]);
  const [result, setResult] = useState(''); const [loading, setLoading] = useState(false); const [error, setError] = useState('');
  const generate = async () => { setLoading(true); setError(''); setResult(''); try { const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ avatarType, personality, visualStyle, backstoryLength, abilities, voiceProfile }) }); const data = await res.json(); if (!res.ok) throw new Error(data.error); setResult(data.result); } catch (e: any) { setError(e.message); } finally { setLoading(false); } };
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white font-sans"><div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">👤 AI Avatar Character Profile</h1><p className="text-gray-400 mb-8">Create detailed avatar character profiles with AI</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {[{ label: 'Avatar Type', value: avatarType, setter: setAvatarType, options: AVATAR_TYPES }, { label: 'Personality', value: personality, setter: setPersonality, options: PERSONALITIES }, { label: 'Visual Style', value: visualStyle, setter: setVisualStyle, options: VISUAL_STYLES }, { label: 'Backstory Length', value: backstoryLength, setter: setBackstoryLength, options: BACKSTORY_LENGTHS }, { label: 'Voice Profile', value: voiceProfile, setter: setVoiceProfile, options: VOICE_PROFILES }].map(({ label, value, setter, options }) => (<div key={label}><label className="block text-sm text-gray-300 mb-2 font-medium">{label}</label><select value={value} onChange={e => setter(e.target.value)} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500">{options.map(o => <option key={o}>{o}</option>)}</select></div>))}
        <div className="md:col-span-2"><label className="block text-sm text-gray-300 mb-2 font-medium">Abilities</label><input value={abilities} onChange={e => setAbilities(e.target.value)} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500" /></div>
      </div>
      <button onClick={generate} disabled={loading} className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 text-white font-semibold py-4 rounded-xl transition-all mb-8">{loading ? '🎭 Creating Character...' : '✨ Generate Avatar Profile'}</button>
      {error && <div className="bg-red-900/40 border border-red-500/50 rounded-xl p-4 text-red-300 mb-6">{error}</div>}
      {result && <div className="bg-[#111827] border border-purple-500/30 rounded-2xl p-8"><pre className="whitespace-pre-wrap text-sm leading-relaxed text-gray-300">{result}</pre></div>}
    </div></div>
  );
}
