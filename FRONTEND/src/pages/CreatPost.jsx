import axios from "axios";

import { useNavigate } from "react-router-dom";

export default function CreatPost() {

const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    try {
      const response = await axios.post("http://localhost:3000/create_post", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Response status:", response.status, "data:", response.data);
      if (response.status >= 200 && response.status < 300) {
        event.target.reset();
        navigate("/feeds"); // Navigate to the feeds page after successful submission
      } else {
        console.error("Non-success status from server:", response.status, response.data);
        alert("Failed to create post: " + (response.data?.message || response.status));
      }
    } catch (error) {
      console.error("Error submitting post:", error);
      alert("Error submitting post. Check console/network and ensure backend is running and CORS is enabled.");
    }
  };
  return (
    <section className="create-post-section">
      <h1>Create Post</h1>

      <form className="create-post-form" onSubmit={handleSubmit}>
        <div className="create-post-container">
          <input
            type="file"
            name="image"
            accept="image/*"
            aria-label="Upload Image"
          />

          <input
            type="text"
            name="caption"
            placeholder="Caption"
            required
          />

          <button type="submit">Create Post</button>
        </div>
      </form>
    </section>
  );
}