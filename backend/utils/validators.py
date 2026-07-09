def validate_signup(data):
    required = ["name", "email", "password"]
    return all(field in data and data[field] for field in required)

def validate_ticket(data):
    required = ["subject", "description", "source_channel", "customer_email"]
    return all(field in data and data[field] for field in required)
def validate_ticket(data):
    required = ["customer_email", "subject", "description", "source_channel"]
    return all(field in data and data[field] for field in required)