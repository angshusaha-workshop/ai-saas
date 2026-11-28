import { MessageSquare } from "lucide-react";

import Heading from "@/components/heading";
import ChatTool from "@/components/chat-tool";

export default function ConversationPage() {
  return (
    <div>
      <Heading
        title="Conversation"
        description="Our most advanced conversation model."
        icon={MessageSquare}
        iconColor="text-violet-500"
      />
      <div className="px-4 lg:px-8">
        <ChatTool
          endpoint="/api/conversation"
          placeholder="How do I calculate the radius of a circle?"
          emptyLabel="No conversation started."
        />
      </div>
    </div>
  );
}