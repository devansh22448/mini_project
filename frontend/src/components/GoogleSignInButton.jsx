import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";

export default function GoogleSignInButton() {
  const navigate = useNavigate();

  useEffect(() => {
    // Load Google Identity Services SDK
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    // Initialize Google Sign-In after script loads
    script.onload = () => {
      if (window.google) {
        window.google.accounts.id.initialize({
          client_id: "YOUR_GOOGLE_CLIENT_ID",
          callback: handleGoogleSignIn,
        });
      }
    };

    return () => {
      try {
        document.body.removeChild(script);
      } catch (e) {
        // Script already removed
      }
    };
  }, []);

  const handleGoogleSignIn = async (response) => {
    try {
      if (!response.credential) {
        toast.error("Failed to get Google credential");
        return;
      }

      // Send credential to backend
      const res = await api.post("/auth/google", {
        credential: response.credential,
      });

      // Store tokens
      const { accessToken, refreshToken, user } = res.data;
      if (accessToken) localStorage.setItem("accessToken", accessToken);
      if (refreshToken) localStorage.setItem("refreshToken", refreshToken);
      if (user) localStorage.setItem("user", JSON.stringify(user));
      if (user?.id) localStorage.setItem("userId", String(user.id));

      toast.success("Google login successful!");
      navigate("/home");
    } catch (err) {
      const errorMsg = err?.response?.data?.message || "Google login failed";
      toast.error(errorMsg);
      console.error("Google sign-in error:", err);
    }
  };

  return (
    <div className="w-full">
      <div
        id="google_signin_button"
        className="flex justify-center"
        style={{
          display: "flex",
          justifyContent: "center",
          width: "100%",
        }}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            if (window.google) {
              window.google.accounts.id.renderButton(
                document.getElementById('google_signin_button'),
                {
                  theme: 'outline',
                  size: 'large',
                  width: '100%',
                  text: 'signin_with'
                }
              );
            }
          `,
        }}
      />
    </div>
  );
}
