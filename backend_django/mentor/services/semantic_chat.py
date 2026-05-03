from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

from mentor.data.knowledge import KNOWLEDGE
from .llm_engine import llm_generate


model=SentenceTransformer(
"BAAI/bge-base-en-v1.5"
)

corpus=[
x["question"]
for x in KNOWLEDGE
]

corpus_embeddings=model.encode(
corpus
)


def semantic_reply(user_query):

 query_emb=model.encode(
 [user_query]
 )

 scores=cosine_similarity(
  query_emb,
  corpus_embeddings
 )[0]


 top=np.argsort(
 scores
 )[-3:][::-1]


 context=[]

 for i in top:
   context.append(
    KNOWLEDGE[i]["answer"]
   )


 prompt=f"""
Use this context:

{chr(10).join(context)}

Question:
{user_query}
"""

 return llm_generate(
  prompt
 )