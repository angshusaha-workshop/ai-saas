import { Code } from "lucide-react";

import Heading from "@/components/heading";
import ChatTool from "@/components/chat-tool";

export default function CodePage() {
  return (
    <div>
      <Heading
        title="Code Generation"
        description="Generate code using descriptive text."
        icon={Code}
        iconColor="text-green-700"
      />
      <div className="px-4 lg:px-8">
        <ChatTool
          endpoint="/api/code"
          placeholder="Simple toggle button using React hooks."
          emptyLabel="No code generated yet."
        />
      </div>
    </div>
  );
}