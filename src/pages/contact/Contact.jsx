import React from 'react'
import "./Contact.css"

const Contact = () => {
  return (
    <div className="contact">
      <form action="https://formspree.io/f/mnndjkez" method='POST'>
        <input
          type="text"
          placeholder="Ent Your Name :"
          name="username"
          required
        />
        <input type="text" placeholder="Email :" name="email" required />
        <textarea
          name="message"
          placeholder="Message"
          id=""
          required
        ></textarea>
        <button>Submit</button>
      </form>
    </div>
  );
}

export default Contact