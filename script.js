// Chat State
let chatHistory = [];
let currentChatId = null;
let conversations = {};
let settings = {
    apiKey: '',
    aiModel: 'demo',
    theme: 'light'
};

// Comprehensive demo responses for academic topics
const demoResponses = {
    'math': [
        'For solving this math problem, let\'s break it down step by step:\n\n1. **Identify what you\'re solving for** - What is the variable or answer you need?\n2. **List all given information** - Write down all numbers and relationships given\n3. **Choose the appropriate formula** - Select the right equation for this problem type\n4. **Substitute values** - Carefully plug in the numbers into the formula\n5. **Solve and check** - Work through algebra, then verify your answer makes sense\n\nRemember: Always show your work and keep units consistent (like meters, seconds, etc.).',
        'Understanding algebraic equations:\n\nWhen solving equations, remember the balance principle:\n- Whatever you do to one side, do to the other side\n- Example: To solve x + 5 = 12\n  - Subtract 5 from both sides: x + 5 - 5 = 12 - 5\n  - Result: x = 7\n\nCommon mistakes to avoid:\n✗ Forgetting to apply operations to both sides\n✗ Making calculation errors\n✗ Not checking your answer by substituting back\n✓ Always verify: 7 + 5 = 12 ✓',
        'Quadratic Equations Explained:\n\nA quadratic equation has the form: ax² + bx + c = 0\n\nThree methods to solve:\n1. **Factoring** - Break into (px + q)(rx + s) = 0\n2. **Quadratic Formula** - x = (-b ± √(b² - 4ac)) / 2a\n3. **Completing the Square** - Rearrange to (x + d)² = e\n\nPractice with simple examples first, then move to harder ones. The quadratic formula works for ALL quadratic equations!',
        'Calculus Fundamentals:\n\n**Derivatives** tell you how fast something is changing:\n- Velocity is the derivative of position\n- Acceleration is the derivative of velocity\n- The derivative shows the slope at any point\n\n**Integrals** do the opposite - they accumulate change:\n- They find areas under curves\n- They reverse the derivative process\n\nKey rule: The derivative of x^n is n·x^(n-1)\nPractice finding derivatives of simple powers first!',
        'Geometry Essentials:\n\n**Types of Triangles:**\n- Equilateral: All sides equal, all angles 60°\n- Isosceles: Two equal sides, two equal angles\n- Scalene: All sides different, all angles different\n- Right Triangle: One 90° angle (Pythagorean theorem applies)\n\n**Pythagorean Theorem:** a² + b² = c²\n(Where c is the hypotenuse - the longest side)\n\n**Area formulas:**\n- Triangle: Area = (1/2) × base × height\n- Rectangle: Area = length × width\n- Circle: Area = πr²'
    ],
    'science': [
        'Understanding the Scientific Method:\n\n**Step 1: Make an Observation**\n- Notice something interesting in nature\n- Ask yourself "Why does this happen?"\n\n**Step 2: Ask a Question**\n- Form a clear, testable question\n- Example: "Does temperature affect the speed of a chemical reaction?"\n\n**Step 3: Form a Hypothesis**\n- Make an educated guess based on existing knowledge\n- Must be testable and falsifiable\n\n**Step 4: Conduct an Experiment**\n- Design a fair test with one variable changing\n- Keep all other variables constant (control)\n\n**Step 5: Analyze Results**\n- Look at your data\n- Does it support your hypothesis?\n\n**Step 6: Draw Conclusions**\n- Explain what the data means\n- Suggest further experiments',
        'Photosynthesis - The Life Process:\n\nPhotosynthesis is how plants make their own food using light energy.\n\n**The Equation:**\n6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂\n\n**Two Main Parts:**\n\n1. **Light Reactions** (in the thylakoids)\n- Require sunlight\n- Split water molecules\n- Release oxygen as waste\n- Create ATP energy\n\n2. **Dark Reactions/Calvin Cycle** (in the stroma)\n- Don\'t need sunlight directly\n- Use ATP from light reactions\n- Convert CO₂ into glucose (sugar)\n\n**Why it matters:** This is how plants feed themselves and produce oxygen for us to breathe!',
        'Cell Structure and Function:\n\n**Prokaryotic Cells** (bacteria):\n- No nucleus\n- No organelles\n- Simple structure\n- DNA floating free\n\n**Eukaryotic Cells** (animals and plants):\n- Have a nucleus (controls the cell)\n- Have organelles (like factories for different jobs)\n\n**Key Organelles:**\n- Mitochondria: Energy production (powerhouse of the cell)\n- Endoplasmic Reticulum: Protein and lipid synthesis\n- Golgi Apparatus: Packages proteins\n- Lysosomes: Break down waste\n- Ribosomes: Make proteins\n- Chloroplasts (plants): Photosynthesis\n\n**Cell Membrane:** Controls what enters and exits the cell',
        'The Periodic Table and Elements:\n\n**Understanding Atoms:**\n- Protons (positive charge) - in nucleus\n- Neutrons (no charge) - in nucleus\n- Electrons (negative charge) - orbit nucleus\n\n**How to Read Element Info:**\n- Atomic Number = number of protons\n- Atomic Mass = protons + neutrons\n- Example: Carbon-12 has 6 protons and 6 neutrons\n\n**Element Groups:**\n- Metals: Conduct electricity, malleable, shiny\n- Nonmetals: Poor conductors, varied properties\n- Metalloids: Between metal and nonmetal properties\n- Noble Gases: Stable, don\'t react easily',
        'Ecosystems and Energy Flow:\n\n**Energy Transfer:**\n1. Sun provides energy\n2. Producers (plants) convert light to chemical energy\n3. Consumers eat producers and each other\n4. Decomposers break down dead material\n\n**Food Chain Example:**\nSun → Grass → Rabbit → Fox\n\n**Energy Loss:**\n- Only ~10% of energy passes to next level\n- 90% is lost as heat and movement\n- Why food chains rarely have more than 4-5 levels\n\n**Biodiversity is crucial for ecosystem stability and resilience!'
    ],
    'essay': [
        'Writing a Strong Essay:\n\n**Structure (The Five-Paragraph Essay):**\n\n**Paragraph 1: Introduction**\n- Hook: Start with something interesting (question, quote, statistic)\n- Background: Provide context\n- Thesis: Your main argument in 1-2 sentences\n\n**Paragraphs 2-4: Body Paragraphs**\nEach should have:\n- Topic sentence: Main point of the paragraph\n- Evidence: Quotes, facts, examples that support your point\n- Analysis: Explain WHY the evidence supports your argument\n- Transition: Connect to next paragraph\n\n**Paragraph 5: Conclusion**\n- Restate thesis (don\'t just copy it)\n- Summarize key points\n- Leave reader with final thought\n\n**Golden Rule:** Each paragraph = one main idea',
        'Essay Writing Tips & Techniques:\n\n**Show, Don\'t Tell:**\n❌ Bad: "The weather was bad"\n✓ Good: "Dark clouds blocked the sun, and cold rain pounded against the windows"\n\n**Use Active Voice:**\n❌ Passive: "The essay was written by Sarah"\n✓ Active: "Sarah wrote the essay"\n\n**Vary Sentence Length:**\n- Long sentences: Complex ideas\n- Short sentences: Emphasis and impact\n- Mix them for rhythm\n\n**Transition Words to Connect Ideas:**\n- First, Second, Furthermore (adding ideas)\n- However, Nevertheless (contrasting)\n- Therefore, As a result, Consequently (cause-effect)\n- Similarly, Likewise (comparing)\n\n**Proofreading Checklist:**\n✓ Grammar and spelling\n✓ Clarity - is it easy to understand?\n✓ Flow - do ideas connect smoothly?\n✓ Evidence - did you support your claims?',
        'The Art of Thesis Statements:\n\nYour thesis is the foundation of your essay - make it strong!\n\n**What Makes a Good Thesis:**\n✓ Specific and clear\n✓ Arguable (not just a fact)\n✓ Supported by evidence in the essay\n✓ Narrow enough to cover in one essay\n\n**Strong Examples:**\n✓ "Climate change is driven by human activities and requires immediate policy intervention" (specific and arguable)\n✓ "Shakespeare\'s use of metaphor in Hamlet reveals the psychological state of the protagonist"\n\n**Weak Examples:**\n❌ "Technology is important" (too vague)\n❌ "The Great Gatsby is a novel about rich people" (too obvious)\n\n**Pro Tip:** Write your first draft thesis, then refine it after writing your essay. You might discover better insights!',
        'Research and Citation Guide:\n\n**Finding Good Sources:**\n- Academic journals and databases (Google Scholar, JSTOR)\n- Books from reputable publishers\n- Government and institutional websites (.gov, .edu, .org)\n- Avoid Wikipedia as primary source (use it for overview only)\n\n**Evaluating Sources (CRAAP Test):**\n- Currency: Is it recent enough?\n- Relevance: Does it relate to your topic?\n- Authority: Is the author/source credible?\n- Accuracy: Is the information factual?\n- Purpose: Is the source biased?\n\n**Citation Styles:**\n- MLA: Humanities (literature, history, languages)\n- APA: Social Sciences (psychology, education, sociology)\n- Chicago: History and some humanities\n- Always cite to avoid plagiarism!\n\n**In-text citations show where you got information**\n**Bibliography/Works Cited lists all sources at the end**',
        'Academic Writing Standards:\n\n**Formal Tone:**\n- Avoid contractions (don\'t = do not)\n- Use third person (he/she/it, not I/you)\n- Avoid slang or casual language\n- Use precise, academic vocabulary\n\n**Common Grammar Issues:**\n- Subject-verb agreement: "The student [singular] is [singular]"\n- Comma splices: Use semicolons or conjunctions between independent clauses\n- Run-on sentences: Break into multiple sentences\n- Pronoun reference: Make sure pronouns clearly refer to nouns\n\n**Paragraph Coherence:**\n- Every sentence should support the topic sentence\n- Use transitions between sentences\n- Ideas should flow logically\n- Avoid jumping between unrelated thoughts\n\n**Length Guidelines:**\n- Introduction: 1 paragraph\n- Body: 3-5 paragraphs (1 page each)\n- Conclusion: 1 paragraph'
    ],
    'study': [
        'The Pomodoro Technique - A Proven Study Method:\n\n**How It Works:**\n1. Choose a task to study\n2. Set a timer for 25 minutes\n3. Study with full focus (no distractions!)\n4. When timer rings, take a 5-minute break\n5. After 4 cycles (2 hours), take a longer 15-30 minute break\n\n**Why It Works:**\n- Breaks work into manageable chunks\n- Your brain can focus better in short bursts\n- Regular breaks prevent burnout\n- Creates sense of urgency (25 minutes = stay focused!)\n\n**Pro Tips:**\n- Turn off phone notifications\n- Close unnecessary browser tabs\n- Have water and snacks ready\n- During break: Walk, stretch, don\'t study!',
        'Active Learning vs. Passive Learning:\n\n**Passive Learning (Less Effective):**\n- Just reading textbook\n- Highlighting everything\n- Re-reading notes\n- Watching lectures without taking notes\n- Problem: Information doesn\'t stick in long-term memory\n\n**Active Learning (More Effective):**\n✓ Create your own study notes (don\'t just copy)\n✓ Ask yourself questions while reading\n✓ Solve practice problems\n✓ Teach the material to someone else\n✓ Create concept maps or diagrams\n✓ Take quizzes to test yourself\n✓ Explain why answers are correct\n\n**Spaced Repetition:**\n- Review new material after 1 day\n- Review again after 3 days\n- Review again after 1 week\n- Review again after 2 weeks\n- This fights forgetting and creates long-term memory!',
        'Study Strategies for Different Learning Styles:\n\n**Visual Learners:**\n✓ Use color-coded notes\n✓ Create mind maps and concept diagrams\n✓ Watch educational videos\n✓ Draw pictures or flowcharts\n✓ Use flashcards with images\n\n**Auditory Learners:**\n✓ Participate in discussions\n✓ Attend lectures and record them\n✓ Read notes aloud\n✓ Listen to educational podcasts\n✓ Teach material to others (explain it)\n\n**Kinesthetic Learners:**\n✓ Do hands-on experiments\n✓ Act out concepts\n✓ Take breaks to move around\n✓ Use manipulatives (physical objects)\n✓ Solve problems on whiteboards\n✓ Study while walking\n\n**Reading/Writing Learners:**\n✓ Take detailed notes\n✓ Write summaries\n✓ Create study guides\n✓ Write practice essays\n✓ Make lists and outlines',
        'Effective Note-Taking Strategies:\n\n**Cornell Note-Taking System:**\n```\n┌─────────────────┬──────────────────┐\n│  Key Points     │  Detailed Notes   │\n│  (Left)         │  (Right)          │\n├─────────────────┼──────────────────┤\n│  Summary (Bottom)                  │\n└────────────────────────────────────┘\n```\n- Left column: Main ideas and questions\n- Right column: Detailed lecture notes\n- Bottom: Summary of the page\n\n**Note-Taking Tips:**\n✓ Use abbreviations (w/ = with, b/c = because)\n✓ Use symbols (→ = leads to, ↑ = increases)\n✓ Don\'t write every word - paraphrase\n✓ Leave space to add info later\n✓ Highlight or underline key concepts\n✓ Review and fill gaps within 24 hours\n✓ Organize by topic, not just line by line',
        'Study Environment and Time Management:\n\n**Creating the Perfect Study Space:**\n✓ Quiet location with minimal distractions\n✓ Good lighting (reduces eye strain)\n✓ Comfortable temperature\n✓ Organized desk with needed materials\n✓ Comfortable chair (but not too comfy!)\n✗ Avoid studying in bed\n✗ Keep phone in another room\n\n**Time Management System:**\n1. **List all tasks** - What do you need to study?\n2. **Prioritize** - What\'s most important/urgent?\n3. **Schedule** - Allocate time for each subject\n4. **Track progress** - Check off completed tasks\n\n**Study Schedule Tips:**\n- Study hardest subject when most alert\n- Mix subjects to prevent boredom\n- Start at least 1 week before major exams\n- Review regularly, not just night before\n- Balance study with exercise and sleep'
    ],
    'exam': [
        'Comprehensive Exam Preparation Guide:\n\n**2-3 Weeks Before Exam:**\n✓ Review syllabus and exam details\n✓ Identify weak areas needing focus\n✓ Create study schedule\n✓ Organize notes by topic\n✓ Gather practice problems and old exams\n\n**1 Week Before Exam:**\n✓ Take full-length practice tests\n✓ Focus on problem areas\n✓ Create summary notes\n✓ Form study group with classmates\n✓ Review key formulas and definitions\n\n**Day Before Exam:**\n✓ Light review of summaries\n✓ Get organized (find exam location)\n✓ Prepare materials needed\n✓ Go to bed early - get good sleep!\n✗ Don\'t cram - it\'s ineffective\n\n**Morning of Exam:**\n✓ Eat healthy breakfast\n✓ Review key concepts one more time\n✓ Arrive early to settle in\n✓ Take deep breaths - you\'ve prepared!',
        'Test-Taking Strategies for Success:\n\n**Before You Start:**\n✓ Read all instructions carefully\n✓ Plan your time (allocate per question)\n✓ Quickly scan all questions\n✓ Note difficult questions for later\n\n**During the Exam:**\n✓ Start with easier questions (build confidence)\n✓ Answer question by question completely\n✓ Show all work (partial credit possible)\n✓ Skip hard questions and come back\n✓ Manage time - don\'t spend 30 min on 5-point question\n✓ Stay calm and focused\n\n**Answer Strategy:**\n- Read question twice to ensure understanding\n- Think before writing\n- Write clearly (grader must read it)\n- For multiple choice: eliminate obviously wrong answers\n- For essays: outline before writing\n- For math: check your arithmetic\n\n**Last 5 Minutes:**\n✓ Review your answers if time permits\n✓ Double-check calculations\n✓ Don\'t change answers unless sure they\'re wrong\n✓ Make sure you answered all questions',
        'Conquering Test Anxiety:\n\n**Before the Exam:**\n✓ Proper preparation reduces anxiety (you\'re ready!)\n✓ Positive self-talk: "I\'ve studied, I can do this"\n✓ Exercise regularly (reduces stress)\n✓ Practice relaxation (deep breathing, meditation)\n✓ Get adequate sleep all week\n\n**During the Exam - Anxiety Management:**\nIf you feel stressed:\n1. **Pause and breathe** - Take 3 deep breaths\n2. **Relax muscles** - Tense and release shoulders\n3. **Positive thought** - Remind yourself you studied\n4. **Start easy** - Do questions you know first\n5. **Don\'t compare** - Focus on your own exam\n\n**Physical Anxiety Symptoms:**\n- Racing heart: Normal! Physical activity helps\n- Shaky hands: Slow down, focus on breathing\n- Stomach issues: Eat light breakfast, avoid too much caffeine\n- Sweating: Dress in layers you can adjust\n\n**Remember:** Some nervous energy is normal and helps you stay alert!',
        'Different Exam Types - Strategies:\n\n**Multiple Choice Exams:**\n✓ Read the question before looking at choices\n✓ Eliminate obviously wrong answers\n✓ Look for most complete/best answer\n✓ Be careful with "all of the above" and "none of the above"\n✓ Watch for double negatives\n✓ Skip and return to uncertain ones\n\n**Short Answer/Fill in the Blank:**\n✓ Write concisely but completely\n✓ Answer the specific question asked\n✓ Use proper terminology\n✓ Check spelling and grammar\n\n**Essay Exams:**\n✓ Outline your answer first (2 minutes)\n✓ Write topic sentence for each paragraph\n✓ Support with specific evidence/examples\n✓ Use clear, organized structure\n✓ Write neatly (graders need to read it)\n✓ Edit and proofread if time allows\n\n**Problem-Solving/Math Exams:**\n✓ Show all work (partial credit!)\n✓ Clearly label answers\n✓ Check your work if time permits\n✓ Circle or box final answer',
        'Post-Exam Review for Future Success:\n\n**Immediately After Exam:**\n✓ Don\'t agonize over it\n✓ Don\'t discuss answers with others (too late!)\n✓ Move on mentally\n✓ Return to normal activities\n\n**When You Get Your Grade:**\n✓ Analyze what you got wrong\n✓ Understand why it was wrong\n✓ Review the correct answer\n✓ Identify patterns in mistakes\n✓ Adjust study strategy for next time\n\n**Common Patterns to Look For:**\n- Did you misunderstand concepts?\n- Did you make careless errors?\n- Did you run out of time?\n- Did you misread questions?\n- Were you not prepared on certain topics?\n\n**Improvement Plan:**\n- Focus more on weak areas\n- Practice more problems\n- Try different study strategies\n- Get help early if struggling\n- Start studying earlier next time\n\n**Use mistakes as learning opportunities, not failures!'
    ],
    'general': [
        'How to Excel in Your Academic Journey:\n\n**Key Success Habits:**\n1. **Attend Class** - Don\'t skip! You learn best in lectures\n2. **Participate** - Ask questions and engage\n3. **Complete Assignments** - They reinforce concepts\n4. **Study Regularly** - Don\'t cram\n5. **Seek Help** - Use office hours and tutoring\n6. **Manage Time** - Stay organized\n7. **Get Sleep** - Your brain needs it\n8. **Stay Healthy** - Exercise, eat well, manage stress\n\n**Resources Available to You:**\n✓ Teachers and professors (office hours)\n✓ Tutoring centers\n✓ Peer study groups\n✓ Library resources\n✓ Academic advisors\n✓ Counseling services\n✓ Online educational platforms',
        'Critical Thinking and Problem-Solving:\n\n**Critical Thinking Process:**\n1. **Understand the problem** - What\'s being asked?\n2. **Gather information** - What do you know?\n3. **Consider perspectives** - Are there multiple viewpoints?\n4. **Evaluate evidence** - Is the source credible?\n5. **Draw conclusions** - What do the facts show?\n6. **Reflect** - Could you be wrong? Is there another view?\n\n**Problem-Solving Steps:**\n1. Define the problem clearly\n2. Identify constraints and requirements\n3. Brainstorm possible solutions\n4. Evaluate pros and cons of each\n5. Choose the best solution\n6. Implement and test it\n7. Reflect on results\n\n**Ask yourself:**\n- Why is this true?\n- What\'s the evidence?\n- Are there assumptions being made?\n- What if the opposite were true?'
    ]
};

/**
 * Enhanced demo response selector with better categorization
 */
function getDemoResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Topic matching logic
    if (lowerMessage.includes('math') || lowerMessage.includes('equation') || lowerMessage.includes('calculus') || 
        lowerMessage.includes('algebra') || lowerMessage.includes('geometry') || lowerMessage.includes('solve') ||
        lowerMessage.includes('formula') || lowerMessage.includes('quadratic') || lowerMessage.includes('problem')) {
        return getRandomResponse(demoResponses.math);
    } 
    else if (lowerMessage.includes('science') || lowerMessage.includes('physics') || lowerMessage.includes('chemistry') || 
             lowerMessage.includes('biology') || lowerMessage.includes('photosynthesis') || lowerMessage.includes('cell') ||
             lowerMessage.includes('element') || lowerMessage.includes('atom') || lowerMessage.includes('ecosystem')) {
        return getRandomResponse(demoResponses.science);
    } 
    else if (lowerMessage.includes('essay') || lowerMessage.includes('writing') || lowerMessage.includes('paragraph') ||
             lowerMessage.includes('thesis') || lowerMessage.includes('introduction') || lowerMessage.includes('conclusion') ||
             lowerMessage.includes('research') || lowerMessage.includes('citation') || lowerMessage.includes('draft')) {
        return getRandomResponse(demoResponses.essay);
    } 
    else if (lowerMessage.includes('study') || lowerMessage.includes('learn') || lowerMessage.includes('pomodoro') ||
             lowerMessage.includes('notes') || lowerMessage.includes('memorize') || lowerMessage.includes('focus') ||
             lowerMessage.includes('concentration') || lowerMessage.includes('technique')) {
        return getRandomResponse(demoResponses.study);
    } 
    else if (lowerMessage.includes('exam') || lowerMessage.includes('test') || lowerMessage.includes('preparation') ||
             lowerMessage.includes('anxiety') || lowerMessage.includes('practice') || lowerMessage.includes('grades')) {
        return getRandomResponse(demoResponses.exam);
    } 
    else {
        return getRandomResponse(demoResponses.general);
    }
}

/**
 * Helper function to get random response from array
 */
function getRandomResponse(responseArray) {
    if (!responseArray || responseArray.length === 0) {
        return 'That\'s an interesting academic question! Here are some suggestions:\n\n1. Break the topic into smaller parts\n2. Research credible sources\n3. Organize your thoughts\n4. Create an outline\n5. Review and revise your understanding\n\nFeel free to ask me about specific subjects like math, science, essay writing, or study strategies!';
    }
    return responseArray[Math.floor(Math.random() * responseArray.length)];
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    startNewChat();
    loadChatHistory();
});

// Start a new chat
function startNewChat() {
    currentChatId = Date.now().toString();
    chatHistory = [];
    conversations[currentChatId] = [];
    const messagesArea = document.getElementById('messages-area');
    
    messagesArea.innerHTML = `
        <div class="welcome-message">
            <h1>Welcome to AcademicAI</h1>
            <p>Your personal AI-powered academic assistant</p>
            <div class="quick-actions">
                <button onclick="quickPrompt('Explain the theory of relativity')">Physics Help</button>
                <button onclick="quickPrompt('Help me write an essay introduction')">Essay Writing</button>
                <button onclick="quickPrompt('Solve this math problem')">Math Tutor</button>
                <button onclick="quickPrompt('Study tips for exams')">Study Tips</button>
            </div>
        </div>
    `;
    
    document.getElementById('chat-title').textContent = 'New Chat';
    saveChatToHistory();
}

// Send message
async function sendMessage(event) {
    event.preventDefault();
    
    const userInput = document.getElementById('user-input');
    const message = userInput.value.trim();
    
    if (!message) return;
    
    // Add user message
    addMessage(message, 'user');
    userInput.value = '';
    userInput.focus();
    
    // Show typing indicator
    showTypingIndicator();
    
    // Get AI response
    const response = await getAIResponse(message);
    removeTypingIndicator();
    
    // Add AI response
    addMessage(response, 'ai');
    
    // Save to history
    saveChatToHistory();
}

// Add message to chat
function addMessage(content, sender) {
    const messagesArea = document.getElementById('messages-area');
    
    // Remove welcome message if it exists
    const welcome = messagesArea.querySelector('.welcome-message');
    if (welcome) welcome.remove();
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = sender === 'user' ? '👤' : '🤖';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = content;
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);
    
    messagesArea.appendChild(messageDiv);
    messagesArea.scrollTop = messagesArea.scrollHeight;
    
    // Add to chat history
    chatHistory.push({ sender, content, timestamp: new Date() });
    if (conversations[currentChatId]) {
        conversations[currentChatId].push({ sender, content, timestamp: new Date() });
    }
}

// Show typing indicator
function showTypingIndicator() {
    const messagesArea = document.getElementById('messages-area');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message ai';
    typingDiv.id = 'typing-indicator';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = '🤖';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content typing-indicator';
    contentDiv.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
    
    typingDiv.appendChild(avatar);
    typingDiv.appendChild(contentDiv);
    
    messagesArea.appendChild(typingDiv);
    messagesArea.scrollTop = messagesArea.scrollHeight;
}

// Remove typing indicator
function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) indicator.remove();
}

// Get AI Response
async function getAIResponse(userMessage) {
    try {
        if (settings.aiModel === 'demo') {
            return getDemoResponse(userMessage);
        } else if (settings.apiKey) {
            return await callOpenAIAPI(userMessage);
        } else {
            return 'Please configure your API key in settings to use AI features. For now, here\'s a demo response:\n\n' + getDemoResponse(userMessage);
        }
    } catch (error) {
        console.error('Error getting AI response:', error);
        return 'Sorry, I encountered an error. Please try again or check your API configuration in settings.';
    }
}

// Call OpenAI API
async function callOpenAIAPI(userMessage) {
    if (!settings.apiKey) {
        throw new Error('API key not configured');
    }
    
    const systemPrompt = `You are AcademicAI, an expert academic assistant designed to help students excel in their studies. 
    You provide clear, concise explanations of concepts, help with problem-solving, offer study strategies, 
    and assist with essay writing and academic writing in general. 
    Always encourage critical thinking and provide step-by-step guidance.
    Format your responses clearly with examples when possible.`;
    
    try {
        // Try OpenAI API first
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${settings.apiKey}`
            },
            body: JSON.stringify({
                model: settings.aiModel,
                messages: [
                    { role: 'system', content: systemPrompt },
                    ...chatHistory.map(msg => ({
                        role: msg.sender === 'user' ? 'user' : 'assistant',
                        content: msg.content
                    })),
                    { role: 'user', content: userMessage }
                ],
                temperature: 0.7,
                max_tokens: 1000
            })
        });
        
        if (!response.ok) {
            // Try alternative: OpenRouter API
            return await callOpenRouterAPI(userMessage, systemPrompt);
        }
        
        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error('OpenAI API error:', error);
        throw error;
    }
}

// Call OpenRouter API (alternative)
async function callOpenRouterAPI(userMessage, systemPrompt) {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${settings.apiKey}`
        },
        body: JSON.stringify({
            model: settings.aiModel === 'gpt-4' ? 'openai/gpt-4' : 'openai/gpt-3.5-turbo',
            messages: [
                { role: 'system', content: systemPrompt },
                ...chatHistory.map(msg => ({
                    role: msg.sender === 'user' ? 'user' : 'assistant',
                    content: msg.content
                })),
                { role: 'user', content: userMessage }
            ],
            temperature: 0.7,
            max_tokens: 1000
        })
    });
    
    if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
    }
    
    const data = await response.json();
    return data.choices[0].message.content;
}

// Quick prompt action
function quickPrompt(prompt) {
    document.getElementById('user-input').value = prompt;
    sendMessage({ preventDefault: () => {} });
}

// Settings Management
function toggleSettings() {
    const modal = document.getElementById('settings-modal');
    modal.classList.toggle('active');
    
    if (modal.classList.contains('active')) {
        document.getElementById('api-key').value = settings.apiKey;
        document.getElementById('ai-model').value = settings.aiModel;
        document.getElementById('theme').value = settings.theme;
    }
}

function saveSettings() {
    settings.apiKey = document.getElementById('api-key').value;
    settings.aiModel = document.getElementById('ai-model').value;
    settings.theme = document.getElementById('theme').value;
    
    localStorage.setItem('academicai-settings', JSON.stringify(settings));
    toggleSettings();
    
    alert('Settings saved successfully!');
}

function loadSettings() {
    const saved = localStorage.getItem('academicai-settings');
    if (saved) {
        settings = JSON.parse(saved);
        if (settings.theme === 'dark') {
            document.documentElement.classList.add('dark-theme');
        }
    }
}

function changeTheme() {
    const theme = document.getElementById('theme').value;
    if (theme === 'dark') {
        document.documentElement.classList.add('dark-theme');
    } else {
        document.documentElement.classList.remove('dark-theme');
    }
}

// Chat History Management
function saveChatToHistory() {
    const chatList = document.getElementById('chat-list');
    const existingItem = chatList.querySelector(`[data-chat-id="${currentChatId}"]`);
    
    let title = 'New Chat';
    if (chatHistory.length > 0) {
        title = chatHistory[0].content.substring(0, 30) + '...';
    }
    
    if (existingItem) {
        existingItem.textContent = title;
    } else {
        const chatItem = document.createElement('div');
        chatItem.className = 'chat-item';
        chatItem.setAttribute('data-chat-id', currentChatId);
        chatItem.textContent = title;
        chatItem.onclick = () => loadChat(currentChatId);
        
        chatList.insertBefore(chatItem, chatList.firstChild);
    }
    
    localStorage.setItem(`chat-${currentChatId}`, JSON.stringify(chatHistory));
}

function loadChatHistory() {
    const chatList = document.getElementById('chat-list');
    
    // Load all saved chats
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('chat-')) {
            const chatId = key.replace('chat-', '');
            const chatData = JSON.parse(localStorage.getItem(key));
            conversations[chatId] = chatData;
            
            const chatItem = document.createElement('div');
            chatItem.className = 'chat-item';
            chatItem.setAttribute('data-chat-id', chatId);
            
            let title = 'Chat';
            if (chatData.length > 0) {
                title = chatData[0].content.substring(0, 30) + '...';
            }
            chatItem.textContent = title;
            chatItem.onclick = () => loadChat(chatId);
            
            chatList.appendChild(chatItem);
        }
    }
}

function loadChat(chatId) {
    currentChatId = chatId;
    chatHistory = conversations[chatId] || [];
    
    const messagesArea = document.getElementById('messages-area');
    messagesArea.innerHTML = '';
    
    chatHistory.forEach(msg => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${msg.sender}`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = msg.sender === 'user' ? '👤' : '🤖';
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = msg.content;
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(contentDiv);
        
        messagesArea.appendChild(messageDiv);
    });
    
    messagesArea.scrollTop = messagesArea.scrollHeight;
    document.getElementById('chat-title').textContent = 'Chat loaded';
}

function clearChat() {
    if (confirm('Are you sure you want to clear all chats? This action cannot be undone.')) {
        localStorage.clear();
        conversations = {};
        chatHistory = [];
        document.getElementById('chat-list').innerHTML = '';
        startNewChat();
        toggleSettings();
        alert('All chats cleared!');
    }
}

// Enter key to send message
document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.target.id === 'user-input') {
        sendMessage(event);
    }
});
