// "use client";
// import { useState } from "react";
// import "../../Styles/Dashboard.css";

// export default function Dashboard() {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");

//   const handleSend = async () => {
//     if (!input.trim()) return;

//     const userMsg = input;

//     setMessages(prev => [...prev, { sender: "user", text: userMsg }]);
//     setInput("");

  
//     const response = await fetch("/api/chat", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ message: userMsg })
//     });

//     const data = await response.json();


//     setMessages(prev => [...prev, { sender: "bot", text: data.reply }]);
//   };

//   return (
//     <>
//       <div className="main1_Dashboard">
//         <div className="chat_container">

//           <div className="messages_box">
//             {messages.map((msg, i) => (
//               <div key={i} className={`msg ${msg.sender}`}>
//                 {msg.text}
//               </div>
//             ))}
//           </div>

//           <div className="input_area">
//             <input
//               value={input}
//               onChange={e => setInput(e.target.value)}
//               placeholder="Type something..."
//             />
//             <button onClick={handleSend}>Send</button>
//           </div>

//         </div>
//       </div>
//     </>
//   );
// }


"use client";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import "../../Styles/Dashboard.css";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";


export default function Dashboard() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
   const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "messages"), orderBy("time", "asc"));
    const unsub = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map((doc) => doc.data()));
    });

    return () => unsub();
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput("");
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMsg })
    });

    await response.json();
  };


    const router = useRouter();
  const [name, setName] = useState("");

  // useEffect(() => {
  //   const isLoggedIn = localStorage.getItem("isLoggedIn");
  //   const user = JSON.parse(localStorage.getItem("user"));

  //   if (isLoggedIn !== "true") {
  //     router.push("/signin");
  //   } else {
  //     setName(user?.name);
  //   }
  // }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const user = JSON.parse(localStorage.getItem("user"));

    if (isLoggedIn !== "true") {
      router.replace("/signin"); 
    } else {
      setName(user?.name);
      setLoading(false);
    }
  }, []);

  if (loading) return null;



  return (
    <div className="main1_Dashboard">
      <div className="chat_container">
        <div className="messages_box">
          {messages.map((msg, i) => (
            <div key={i} className={`msg ${msg.sender}`}>
              {msg.text}
            </div>
          ))}
        </div>
        <div className="input_area">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type something..."
          />
          <button onClick={handleSend}>Send</button>
        </div>
      </div>
    </div>
  );
}