"use client";

import React from "react";
import Obfuscate from "react-obfuscate";
import { extensionEmail, extensionName } from "@/app/lib/constants";

export default function DisplaySafeEmail() {
  return (
    <Obfuscate
      email={extensionEmail}
      headers={{
        subject: `${extensionName} Support`,
      }}
    />
  );
}
