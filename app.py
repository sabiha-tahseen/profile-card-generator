from urllib.parse import urlparse

from flask import Flask, jsonify, render_template, request

app = Flask(__name__)
MAX_BIO_LENGTH = 300


@app.get("/")
def home():
    return render_template("index.html")


@app.post("/profile")
def create_profile():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Please submit valid JSON data."}), 400

    name = data.get("name", "")
    bio = data.get("bio", "")
    image_url = data.get("image_url", "")

    # Reject non-text values rather than allowing unexpected input types.
    if not all(isinstance(value, str) for value in (name, bio, image_url)):
        return jsonify({"error": "All fields must contain text."}), 400

    name, bio, image_url = name.strip(), bio.strip(), image_url.strip()

    if not name or not bio or not image_url:
        return jsonify({"error": "Please complete all three fields."}), 400

    if len(name) > 60:
        return jsonify({"error": "Name must be 60 characters or fewer."}), 400

    if len(bio) > MAX_BIO_LENGTH:
        return jsonify({
            "error": f"Bio must be {MAX_BIO_LENGTH} characters or fewer."
        }), 400

    parsed_url = urlparse(image_url)
    if (
        not image_url.startswith("https://")
        or parsed_url.scheme != "https"
        or not parsed_url.netloc
    ):
        return jsonify({
            "error": "Image URL must be a valid URL starting with https://"
        }), 400

    return jsonify({
        "message": "Your profile is ready!",
        "profile": {
            "name": name,
            "bio": bio,
            "image_url": image_url
        }
    }), 200


if __name__ == "__main__":
    app.run(debug=True)
