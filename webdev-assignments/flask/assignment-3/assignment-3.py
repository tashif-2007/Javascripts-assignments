from flask import Flask, request
import json

app = Flask(__name__)
@app.route('/add')
def add_word():
    english = request.args.get("en")
    finnish = request.args.get("fi")
    
    if not english or not finnish:
        return {
            "error": "English and fnnish words are not required"
        }, 404

    with open('D:/Tashif - Docs/Web Development/webdev-assignments/flask/assignment-3/dictionary.json', encoding='UTF-8') as file:
        dictionary = json.load(file)

    dictionary[english.lower()] = finnish

    with open('D:/Tashif - Docs/Web Development/webdev-assignments/flask/assignment-3/dictionary.json', 'w') as file:
        json.dump(dictionary, file)      

    response = {
        "English": english,
        "Finnish": finnish
    }  
    return response

if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=3000,
        use_reloader = True,
        debug = True
    )