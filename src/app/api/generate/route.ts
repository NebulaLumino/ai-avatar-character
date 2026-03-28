import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
function getDeepSeekClient() { return new OpenAI({ baseURL: 'https://api.deepseek.com/v1', apiKey: process.env.DEEPSEEK_API_KEY || '' }); }
export async function POST(req: NextRequest) {
  try {
    const { avatarType, personality, visualStyle, backstoryLength, abilities, voiceProfile } = await req.json();
    const prompt = `You are an expert character designer and narrative writer. Generate a detailed avatar character profile for:
- Avatar Type: ${avatarType || 'Virtual assistant/Guide'}
- Personality: ${personality || 'Warm, witty, slightly mysterious'}
- Visual Style: ${visualStyle || 'Anime-inspired with realistic lighting'}
- Backstory Length: ${backstoryLength || 'Medium (3-5 paragraphs)'}
- Abilities: ${abilities || 'Emotion recognition, multilingual, adaptive learning'}
- Voice Profile: ${voiceProfile || 'Warm female voice, slight British accent, 25-30 years old'}

Provide:
1. Character Concept & Elevator Pitch
2. Physical Description (face, body, distinctive features, color palette)
3. Personality Matrix (MBTI-style traits, values, flaws, strengths)
4. Backstory & Origin Story
5. Motivation, Goals & Conflicts
6. Speech Patterns & Dialogue Style (with 3 example lines)
7. Signature Mannerisms & Animations
8. Relationship Map (how this avatar interacts with users)
9. Visual Design Variations (casual, formal, emotional states)
10. Technical Implementation Notes (skeleton, blend shapes, idle animations)

Format with clear sections and rich detail.`;
    const completion = await getDeepSeekClient().chat.completions.create({ model: 'deepseek-chat', messages: [{ role: 'user', content: prompt }], temperature: 0.8, max_tokens: 2000 });
    return NextResponse.json({ result: completion.choices[0]?.message?.content || 'No response.' });
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
