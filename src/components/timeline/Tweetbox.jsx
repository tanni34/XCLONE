import { Avatar, Button, CircularProgress } from "@mui/material";
import React,{ useState } from "react";
import "./Tweetbox.css"
import { collection, addDoc, serverTimestamp, } from "firebase/firestore";
import db from "../../firebase";
import { Verified } from "@mui/icons-material";

function Tweetbox(verified) {
    const [ tweetMessage, setTweetMessage ] = useState("");
    const [ imageFile, setImageFile ] = useState(null);
    const [loading, setLoading] = useState(false);
    const [preview, setPreview] = useState("");
    const [error, setError] = useState(""); 
    
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) { //5MB
                setError("***");
            return;
        }
        setImageFile(file);
        setPreview(URL.createObjectURL(file));
        setError("");
        }
    };

    const convertToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = (error) => reject(error);
        });
    };

    const sendTweet = async (e) => {
        e.preventDefault();
        if (!tweetMessage && !imageFile) {
            setError("テキスト***");
            return;
        }

        setLoading(true);
        try {
            let base64Image = "";
            if (imageFile) {
                if (imageFile.size > 5 * 1024 * 1024) { // 5MB***
                    setError("****");
                setLoading(false);
            return;
        }
        base64Image = await convertToBase64(imageFile);
            }

        await addDoc(collection(db, "posts"),{
            displayName:"Nissho Code",
            userName:"nisshoCode",
            Verified: true,
            text:tweetMessage,
            avatar:"https://yosshyjungle.sakura.ne.jp/oa_works/smile_man.png",
            image:base64Image,
            timestamp: serverTimestamp(),
        });

        setTweetMessage("");
        setImageFile(null);
        setPreview("");
        setError("");

    } catch (err) {
        setError("***");
        console.error(err);
    }finally{
        setLoading(false);
    }    
    };
    
    
    return (
        <div className="tweetbox">
            <from>
                <div className="tweetbox_input">
                    <Avatar />
                    <input
                    value={tweetMessage} 
                    placeholder="いまどうしてる" 
                    type="text"
                    onChange={(e)=> setTweetMessage(e.target.value)}
                    required
                    />
                </div>
                <div className="tweetBox_imageInputContainer">
                    <input
                    className="tweetBox_imageInput"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    />
                </div>
                {preview && (
                    <div className="tweetBox_preview" >
                        <img
                        src={preview}
                        alt="preview"
                        style={{maxWidth: "100%", maxHeight: "200px"}} />
                    </div> 
                )}
                {error && <p className="tweetBox_error">{error}</p>}
                <Button
                className="tweetBox_tweetButton"
                type="submit"
                onClick={sendTweet}
                disabled={loading}
                >
                    {loading ? <CircularProgress size={24} /> : "Postする"}
                </Button>
            </from>
        </div>
    )
}    
                        

export default Tweetbox