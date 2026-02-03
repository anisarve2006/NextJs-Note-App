import React from "react";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";

const NavbarRight = () => {
  return (
    <div className="flex items-center gap-4">
      <SignedOut>
        <SignInButton />
        <SignUpButton>
          <button className="bg-[#999999] text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-9 px-4 sm:px-6 cursor-pointer">
            Sign Up
          </button>
        </SignUpButton>
      </SignedOut>
      <SignedIn>
        <UserButton />
      </SignedIn>
    </div>
  );
};

export default NavbarRight;
