import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useEarlyAccess } from "@/hooks/useFirestore";

const EarlyAccessForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const { toast } = useToast();
  const { addEarlyAccessUser, loading, error } = useEarlyAccess();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !email) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    try {
      await addEarlyAccessUser({
        name,
        email,
        interests: ['early-access'],
        source: 'website-landing-page',
      });
      
      toast({
        title: "Success!",
        description: "You've been added to our early access list. We'll be in touch soon!",
      });
      
      setName("");
      setEmail("");
    } catch (error) {
      toast({
        title: "Error", 
        description: error?.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto">
      <div className="space-y-4">
        <Input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={loading}
          required
        />
        <Input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          required
        />
        <Button 
          type="submit" 
          variant="hero" 
          size="lg" 
          className="w-full text-lg px-8 py-4"
          disabled={loading}
        >
          {loading ? "Joining..." : "Join Early Access"}
        </Button>
      </div>
    </form>
  );
};

export default EarlyAccessForm;
