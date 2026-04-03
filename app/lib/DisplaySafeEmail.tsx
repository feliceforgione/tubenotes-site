import Obfuscate from "react-obfuscate";
import { extensionEmail, extensionName } from "@/app/lib/constants";

export default function DisplaySafeEmail() {
  return (
    <Obfuscate
      email={extensionEmail}
      headers={{
        subject: `${extensionName} Support`,
      }}
      className="text-blue-400"
    />
  );
}
