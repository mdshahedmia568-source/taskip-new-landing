import { ClaudeChatMockup, ChatGptChatMockup } from './aiChatMockups';
import AiToolsBand from './AiToolsBand';

const LEADS = [
  { name: 'Sarah Connor', email: 'sarah@brightwave.co' },
  { name: 'Marcus Bennett', email: 'marcus@rivera.co' },
  { name: 'Daniel Cole', email: 'daniel@apexstudio.io' },
  { name: 'Priya Kapoor', email: 'priya@codermoon.dev' },
];

export default function McpSectionMockup({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <ChatGptChatMockup prompt="get my latest leads" workedFor="5s">
          <p className="text-[7.5px] text-gray-800">Here are your latest leads:</p>
          <table className="mt-1.5 w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-gray-100 text-[6px] uppercase tracking-wide text-gray-400">
                <th className="py-1 pr-1.5 font-semibold">#</th>
                <th className="py-1 pr-2 font-semibold">Client</th>
                <th className="py-1 font-semibold">Email</th>
              </tr>
            </thead>
            <tbody>
              {LEADS.map((l, i) => (
                <tr key={l.name} className="border-b border-gray-50">
                  <td className="py-1 pr-1.5 text-gray-400">{i + 1}</td>
                  <td className="py-1 pr-2 text-gray-700">{l.name}</td>
                  <td className="py-1 text-blue-500 underline decoration-gray-200">{l.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-[7px] text-gray-500">Your workspace has <b className="text-gray-700">34 leads</b> in total.</p>
        </ChatGptChatMockup>
      );
    case 1:
      return (
        <ClaudeChatMockup
          conversationTitle="Draft invoice for Acme Inc."
          prompt="Draft an invoice for Acme Inc. for last month's retainer."
          toolLabel="Taskip create invoice"
        >
          <p className="text-[7.5px] text-gray-800">The invoice is drafted and ready for review:</p>
          <ul className="mt-1.5 list-disc space-y-1 pl-3 text-[7.5px] text-gray-800">
            <li><b>Client:</b> Acme Inc.</li>
            <li><b>Amount:</b> $2,400</li>
            <li><b>Status:</b> Draft</li>
          </ul>
          <p className="mt-1.5 text-[7.5px] text-gray-800">It&apos;s saved in Taskip, review it and send whenever you&apos;re ready.</p>
        </ClaudeChatMockup>
      );
    case 2:
      return (
        <ClaudeChatMockup
          conversationTitle="Taskip connection status"
          prompt="Is the Taskip connection working? Check the auth status."
          toolLabel="Taskip get workspace"
        >
          <p className="text-[7.5px] text-gray-800">Yes, the Taskip connection is working and you&apos;re authenticated:</p>
          <ul className="mt-1.5 list-disc space-y-1 pl-3 text-[7.5px] text-gray-800">
            <li><b>Workspace:</b> Bright Studio Co</li>
            <li><b>Plan:</b> Pro</li>
            <li><b>Timezone:</b> America/New_York</li>
          </ul>
          <p className="mt-1.5 text-[7.5px] text-gray-800">The current token is valid, no refresh needed.</p>
        </ClaudeChatMockup>
      );
    case 3:
    default:
      return <AiToolsBand />;
  }
}
