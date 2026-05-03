from mentor.data.knowledge import KNOWLEDGE


def mentor_reply(query):

 q=query.lower()

 if "project" in q:
    return KNOWLEDGE["backend projects"]

 elif "ml engineer" in q:
    return KNOWLEDGE["ml engineer roadmap"]

 elif "interview" in q:
    return KNOWLEDGE["django interview"]

 elif "ats" in q:
    return KNOWLEDGE["improve ats"]

 else:
    return """
Ask me about:
projects
ATS
roadmaps
interviews
career switching
"""
