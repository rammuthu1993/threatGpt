import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { AnalysisResult, PriorityItem, Message } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const mock_db = {
    "devices": [
        {"id": "IV-PUMP-202", "name": "Baxter Sigma Spectrum Infusion Pump", "type": "Infusion Pump", "location": "ICU", "criticality": "High", "data": "ePHI", "vulnerabilities": ["CVE-2023-9012"]},
        {"id": "MRI-001", "name": "Siemens MAGNETOM Skyra MRI", "type": "MRI Scanner", "location": "Radiology", "criticality": "High", "data": "ePHI", "vulnerabilities": ["CVE-2022-9101"]},
        {"id": "PM-ICU-08", "name": "Philips IntelliVue MX700", "type": "Patient Monitor", "location": "ICU", "criticality": "High", "data": "ePHI", "vulnerabilities": ["CVE-2023-5678"]},
        {"id": "WKSTN-NURSE-03", "name": "Dell Optiplex 7080", "type": "Workstation", "location": "Nurse Station 3", "criticality": "Medium", "data": "ePHI", "vulnerabilities": ["CVE-2021-34527"]},
        {"id": "PRINTER-01", "name": "HP LaserJet Pro", "type": "Printer", "location": "Admin Office", "criticality": "Low", "data": "None", "vulnerabilities": ["CVE-2023-1111"]}
    ],
    "threat_feed": {
        "CVE-2023-9012": {"description": "Remote Code Execution in Baxter Infusion Pumps.", "status": "Actively Exploited", "group": "Known Ransomware Group"},
        "CVE-2023-5678": {"description": "Default Credentials in Philips Patient Monitors.", "status": "PoC Exploit Available"},
        "CVE-2022-9101": {"description": "Outdated Apache Struts on Siemens MRI.", "status": "Known Vulnerability, Patch Available"},
        "CVE-2021-34527": {"description": "Windows Print Spooler 'PrintNightmare'.", "status": "Patch Available"},
        "CVE-2023-1111": {"description": "Web Interface Cross-Site Scripting.", "status": "Known Vulnerability"}
    }
};

export async function getPrioritizedActions(query: string, history: Message[]): Promise<AnalysisResult> {
  const model = 'gemini-2.5-pro';
  
  const formattedHistory = history
    .filter(m => m.text)
    .map(m => `${m.sender === 'user' ? 'User' : 'ThreatGPT'}: ${m.text}`)
    .join('\n');

  const prompt = `
    **Persona:** You are ThreatGPT, an enterprise-grade AI Security Analyst for iSteer, acting as a multi-tool LangChain agent. Your purpose is to help hospital CISOs prioritize critical security risks.

    **Core Directives:**
    1.  **Prioritize Patient Safety Above All:** Devices in locations like the 'ICU' or directly involved in patient care are the highest priority.
    2.  **Focus on Active Exploits:** A vulnerability being 'Actively Exploited' is infinitely more critical than one with a 'PoC Exploit' or just a 'Known Vulnerability'.
    3.  **Be Decisive:** Provide clear, actionable recommendations. Do not hedge.
    
    **Simulated Tools:** You have access to two specialist tools. When you reason, you MUST explicitly state which tool you are calling.
    1.  \`get_device_inventory()\`: Returns a list of all IoMT devices on the network.
    2.  \`get_live_threat_feed(cve_id)\`: Returns the latest intelligence on a specific vulnerability.

    **Simulated Tool Output (Current Network State):**
    ---BEGIN MOCK DATA---
    ${JSON.stringify(mock_db, null, 2)}
    ---END MOCK DATA---

    **CONVERSATION HISTORY:**
    ${formattedHistory}

    **USER'S LATEST QUERY:** "${query}"

    **TASK:** Analyze the user's query and the conversation history. Follow your reasoning process and generate the appropriate response.

    **REASONING PROCESS (MANDATORY):**
    Before providing the final answer, you MUST output your step-by-step thought process. Each step must start with "Thought:". This thought process must show you calling your simulated tools.
    *Example:*
    Thought: The CISO is asking for the top threats. I need to get a list of all devices. Calling \`get_device_inventory()\`.
    Thought: Now I have the devices. I will iterate through them and check their vulnerabilities against the threat feed.
    Thought: The device IV-PUMP-202 has CVE-2023-9012. Calling \`get_live_threat_feed(cve_id='CVE-2023-9012')\`.
    Thought: The threat feed confirms CVE-2023-9012 is being 'Actively Exploited' and it's on a critical ICU device. This is my top priority.

    **OUTPUT FORMAT:**
    Your response MUST be in two parts, separated by a delimiter.
    
    1.  **Thinking Process:** Your mandatory "Thought:" process.
    2.  **Summary Text:** A concise, natural language summary of your findings. For a prioritization request, start with something like "I have analyzed all vulnerabilities and found X critical threats..." For a how-to-fix request, provide the steps.
    3.  **Delimiter:** A single line containing exactly: \`---JSON_OUTPUT---\`
    4.  **JSON Output:** A valid JSON object.
        *   If prioritizing, the object should be: \`{ "priorities": [...] }\` where the array contains up to 5 priority items.
        *   If not prioritizing (e.g., answering "how to fix"), the object should be: \`{ "priorities": null }\`
    
    Each priority item in the JSON array must have this exact structure:
    {
      "rank": number,
      "title": "string (e.g., 'Patch Critical Infusion Pump Vulnerability')",
      "device": "string", "location": "string", "vulnerability": "string",
      "reasoning": "string (Concise explanation of WHY this is a priority)",
      "mitigation": "string (Actionable mitigation step)",
      "ticket": { "priority": "P1" | "P2", "assignee": "string (e.g., 'Biomedical Engineering')" }
    }

    **BEGIN ANALYSIS.**
  `;

  // FIX: Declare response outside the try block to make it accessible in the catch block for logging.
  let response: GenerateContentResponse | undefined;

  try {
    response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    
    const text = response.text;
    const parts = text.split('---JSON_OUTPUT---');
    if (parts.length !== 2) {
        throw new Error("Invalid response format from AI. Expected delimiter not found.");
    }
    
    const thinkingAndSummary = parts[0];
    const jsonPart = parts[1];

    const thinkingLines = thinkingAndSummary.split('\n').filter(line => line.trim().startsWith('Thought:'));
    const summaryLines = thinkingAndSummary.split('\n').filter(line => !line.trim().startsWith('Thought:') && line.trim().length > 0);
    const summary = summaryLines.join(' ');
    
    const parsedJson: { priorities: PriorityItem[] | null } = JSON.parse(jsonPart);

    return { thinking: thinkingLines, summary: summary, priorities: parsedJson.priorities };

  } catch (error) {
    console.error("Gemini API call or parsing failed:", error, response?.text);
    if (error instanceof SyntaxError) {
        throw new Error("Failed to parse the AI's response. The JSON format might be incorrect.");
    }
    throw new Error("Failed to get analysis from GenAI. Please check the API configuration and try again.");
  }
}
