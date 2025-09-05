import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface BusinessCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
  className?: string;
  variant?: "default" | "primary" | "secondary";
}

export const BusinessCard = ({ 
  title, 
  description, 
  icon, 
  onClick, 
  className,
  variant = "default" 
}: BusinessCardProps) => {
  return (
    <Card className={cn(
      "group cursor-pointer transition-all duration-300 hover:shadow-card hover:-translate-y-1",
      "bg-gradient-card border-border/50",
      variant === "primary" && "ring-2 ring-primary/20",
      variant === "secondary" && "ring-2 ring-secondary/20",
      className
    )} onClick={onClick}>
      <CardContent className="p-6">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className={cn(
            "p-4 rounded-xl transition-colors duration-300",
            variant === "primary" && "bg-primary/10 text-primary group-hover:bg-primary/20",
            variant === "secondary" && "bg-secondary/10 text-secondary group-hover:bg-secondary/20",
            variant === "default" && "bg-accent/10 text-accent group-hover:bg-accent/20"
          )}>
            {icon}
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          </div>
          <Button 
            variant="outline" 
            size="sm"
            className="group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all"
          >
            Mulai
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};