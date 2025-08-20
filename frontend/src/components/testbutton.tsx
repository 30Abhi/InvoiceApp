import { useAuth } from "@clerk/clerk-react";
import React from 'react';

const GetTokenButton = () => {
  const { getToken } = useAuth();

  const logTestToken = async () => {
    console.log("Requesting token with 'test' template...");
    // This specifically requests a token using your custom template
    const token = await getToken({ template: "testManager" });
    console.log("COPY THIS TOKEN:", token);
    alert("New token for the 'test' template is in the console!");
  };

  return (
    <button onClick={logTestToken} style={{ margin: '20px', padding: '10px' }}>
      Get 'test' API Token
    </button>
  );
};

export default GetTokenButton;