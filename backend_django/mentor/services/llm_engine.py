import ollama

client=ollama.Client(
 host="http://172.17.0.1:11434"
)


def llm_generate(prompt):

 response=client.chat(

   model="qwen2.5:1.5b",

   messages=[

   {
   "role":"system",
   "content":
"""
You are Aarivio AI mentor.

Act as senior software architect.

Answer practical and concise.

Keep response under 120 words.
"""
   },

   {
   "role":"user",
   "content":prompt
   }

  ],

  options={
   "temperature":0.2
  }

 )

 return response["message"]["content"]