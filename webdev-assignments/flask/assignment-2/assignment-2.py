from flask import Flask
import json

app = Flask(__name__)
@app.route('/translate/<text>')
def translate(text):
    with open('D:/Tashif - Docs/Web Development/webdev-assignments/flask/assignment-2/dictionary.json', encoding='UTF-8') as file:
        dictionary = json.load(file)
    text = text.lower()
    if text not in dictionary:
        response = {
            "error": "Word not found"
        }
        return response, 404
    translation = (dictionary[text])
    response = {
        "English": str(text),
        "Finnish": str(translation)
    }
    return response

if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=3000,
        use_reloader = True,
        debug = True
    )