import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { DM_Sans } from "next/font/google";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div className={`container mx-auto p-4 ${dmSans.variable}`}>
      <div className="flex flex-col gap-y-4">
        <div>
          <Button variant="elevated" size="lg">
            I am a button
          </Button> 
        </div>
        <div>
          <Input placeholder="I am an input" />
        </div>
        <div>
          <Progress value={50} />
        </div>
        <div>
          <Textarea placeholder="Type here..." />
        </div>
        <div>
          <Checkbox>
          </Checkbox>
        </div>
      </div>
    </div>
  );
}