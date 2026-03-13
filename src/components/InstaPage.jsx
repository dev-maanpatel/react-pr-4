import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const InstaPage = () => {

    const [showInput, setShowInput] = useState(false);
    const [comment, setComment] = useState("");
    const [comments, setComments] = useState([]);
    const [liked, setLiked] = useState(false);
    const [saved, setSaved] = useState(false);

    const randomUsers = [
        "rohit_77", "dev_patel", "king_rahul", "jay_shah", "cool_meet",
        "krishna_bhakt", "harsh_07", "viral_patel", "neel_999", "dhruv_editz"
    ];

    const handleSend = () => {
        if (comment.trim() === "") { alert("Please enter a comment"); return; }
        const randomName = randomUsers[Math.floor(Math.random() * randomUsers.length)];
        setComments([{ name: randomName, text: comment }, ...comments]);
        setComment("");
    };

    return (
        <div className="container py-4">

            <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-4">
                <h4 className="fw-bold m-0">Instagram</h4>
                <div>
                    <i className="bi bi-heart fs-4 me-3"></i>
                    <i className="bi bi-chat fs-4"></i>
                </div>
            </div>

            <div className="row justify-content-center">
                <div className="col-md-6">

                    <div className="border rounded bg-white">

                        <div className="d-flex align-items-center justify-content-between p-3">
                            <div className="d-flex align-items-center">
                                <img src="./img/profilepic.jpg" className="rounded-circle me-2" width="40" alt="" />
                                <div>
                                    <div className="fw-bold">virat.kohli</div>
                                    <small className="text-muted">London</small>
                                </div>
                            </div>
                            <i className="bi bi-three-dots"></i>
                        </div>

                        <img src="./img/post.jpg" className="img-fluid" alt="" />

                        <div className="p-3">

                            <div className="d-flex justify-content-between mb-2">
                                <div>
                                    <i className={`bi ${liked ? "bi-heart-fill text-danger" : "bi-heart"} fs-4 me-3`} style={{ cursor: "pointer" }} onClick={() => setLiked(!liked)}></i>
                                    <i className="bi bi-chat fs-4 me-3" style={{ cursor: "pointer" }} onClick={() => setShowInput(!showInput)}></i>
                                    <i className="bi bi-send fs-4"></i>
                                </div>
                                <i className={`bi ${saved ? "bi-bookmark-fill" : "bi-bookmark"} fs-4`} style={{ cursor: "pointer" }} onClick={() => setSaved(!saved)}></i>
                            </div>

                            <div className="fw-bold mb-1">16.1M likes</div>

                            <div className="mb-2">
                                <strong>virat.kohli</strong> Stepping into 2026 with the light of my life ❤️😇 @anushkasharma
                            </div>

                            <div className="mb-2">
                                {comments.map((com, index) => (
                                    <div key={index}><strong>{com.name}</strong> {com.text}</div>
                                ))}
                            </div>

                            {showInput && (
                                <div className="d-flex align-items-center border-top pt-2">
                                    <input type="text" className="form-control border-0 shadow-none" placeholder="Add a comment..." value={comment} onChange={(e) => setComment(e.target.value)} />
                                    <button className="btn text-primary fw-bold" onClick={handleSend}>Post</button>
                                </div>
                            )}

                        </div>

                    </div>

                </div>
            </div>

        </div>
    );
};

export default InstaPage;