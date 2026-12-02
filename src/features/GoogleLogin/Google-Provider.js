

import { 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged 
} from "firebase/auth";


const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const loggedInUser = result.user;
      
      // Access the user ID directly here if needed
      console.log("Successfully signed in! User ID:", loggedInUser.uid);
    } catch (error) {
      console.error("Error during sign-in:", error.message);
    }
  };