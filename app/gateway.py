import requests

from app import config


def charge(pan, cvv, amount):
    body = {"pan": pan, "cvv": cvv, "amount": amount}
    return requests.post(config.GATEWAY_URL, data=body, verify=False)
