import requests
from requests.auth import HTTPBasicAuth
from flask import current_app

def create_jira_ticket(ticket):
    url = f"{current_app.config['JIRA_BASE_URL']}/rest/api/3/issue"
    auth = HTTPBasicAuth(
        current_app.config["JIRA_EMAIL"],
        current_app.config["JIRA_API_TOKEN"]
    )

    headers = {
        "Accept": "application/json",
        "Content-Type": "application/json"
    }

    payload = {
        "fields": {
            "project": {"key": current_app.config["JIRA_PROJECT_KEY"]},
            "summary": f"[{ticket.priority}] {ticket.subject}",
            "issuetype": {"name": "Task"},
            "description": {
                "type": "doc",
                "version": 1,
                "content": [
                    {
                        "type": "paragraph",
                        "content": [{"type": "text", "text": ticket.description}]
                    }
                ]
            },
            "labels": [ticket.source_channel, ticket.priority.lower(), "smart-support"]
        }
    }

    response = requests.post(url, json=payload, headers=headers, auth=auth, timeout=20)
    return response.json(), response.status_code