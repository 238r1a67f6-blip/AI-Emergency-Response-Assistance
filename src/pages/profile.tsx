import { AppLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useGetUserProfile, useUpsertUserProfile } from "@workspace/api-client-react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { User, Mail, Phone, Droplets, HeartPulse, Users, Save, Loader2 } from "lucide-react";

const profileSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().optional(),
  bloodGroup: z.string().optional(),
  medicalConditions: z.string().optional(),
  emergencyContacts: z.string().optional(),
});

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

function FieldIcon({ icon: Icon, color }: { icon: React.ElementType; color: string }) {
  return (
    <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}>
      <Icon className="w-4 h-4" />
    </div>
  );
}

export default function Profile() {
  const { data: profile, isLoading } = useGetUserProfile();
  const upsert = useUpsertUserProfile();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: "", email: "", phone: "", bloodGroup: "", medicalConditions: "", emergencyContacts: "" },
  });

  useEffect(() => {
    if (profile) {
      form.reset({
        name: profile.name ?? "",
        email: profile.email ?? "",
        phone: profile.phone ?? "",
        bloodGroup: profile.bloodGroup ?? "",
        medicalConditions: profile.medicalConditions ?? "",
        emergencyContacts: profile.emergencyContacts ?? "",
      });
    }
  }, [profile, form]);

  const onSubmit = (values: z.infer<typeof profileSchema>) => {
    upsert.mutate({ data: values }, {
      onSuccess: () => toast({ title: "Profile saved", description: "Your medical profile has been updated." }),
      onError: () => toast({ title: "Failed to save", description: "Please try again.", variant: "destructive" }),
    });
  };

  const initials = profile?.name
    ? profile.name.split(" ").map(n => n[0]).slice(0, 2).join("").toUpperCase()
    : "?";

  return (
    <AppLayout>
      <div className="flex flex-col gap-6 max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold shadow-lg shadow-primary/20 flex-shrink-0">
            {initials}
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Medical Profile</h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              Keep your medical info up to date for faster emergency response.
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-16 gap-2 text-muted-foreground">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span className="text-sm">Loading your profile…</span>
          </div>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              {/* Personal Details */}
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <div className="w-7 h-7 rounded-lg bg-blue-500/10 flex items-center justify-center">
                      <User className="w-4 h-4 text-blue-500" />
                    </div>
                    Personal Details
                  </CardTitle>
                  <CardDescription>Basic identification shared with responders.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField control={form.control} name="name" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-muted-foreground" /> Full Name
                        </FormLabel>
                        <FormControl><Input placeholder="Your full name" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="email" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-muted-foreground" /> Email Address
                        </FormLabel>
                        <FormControl><Input {...field} disabled className="opacity-60" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="phone" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-muted-foreground" /> Phone Number
                        </FormLabel>
                        <FormControl><Input placeholder="+91 00000 00000" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="bloodGroup" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-1.5">
                          <Droplets className="w-3.5 h-3.5 text-muted-foreground" /> Blood Group
                        </FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select blood group" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {BLOOD_GROUPS.map(bg => (
                              <SelectItem key={bg} value={bg}>
                                <span className="font-semibold">{bg}</span>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                </CardContent>
              </Card>

              {/* Medical Info */}
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <div className="w-7 h-7 rounded-lg bg-red-500/10 flex items-center justify-center">
                      <HeartPulse className="w-4 h-4 text-red-500" />
                    </div>
                    Medical Information
                  </CardTitle>
                  <CardDescription>Conditions, allergies, and medications for responders.</CardDescription>
                </CardHeader>
                <CardContent>
                  <FormField control={form.control} name="medicalConditions" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-1.5">
                        <HeartPulse className="w-3.5 h-3.5 text-muted-foreground" /> Pre-existing Conditions
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="E.g. Diabetes Type 2, Penicillin allergy, Blood pressure medication (Amlodipine 5mg)…"
                          className="min-h-[110px] resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </CardContent>
              </Card>

              {/* Emergency Contacts */}
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <div className="w-7 h-7 rounded-lg bg-green-500/10 flex items-center justify-center">
                      <Users className="w-4 h-4 text-green-600" />
                    </div>
                    Emergency Contacts
                  </CardTitle>
                  <CardDescription>These contacts will be notified when you trigger an SOS alert.</CardDescription>
                </CardHeader>
                <CardContent>
                  <FormField control={form.control} name="emergencyContacts" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-muted-foreground" /> Contacts
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder={"Name – Relationship – Phone (one per line)\nE.g. Ravi Kumar – Father – +91 98765 43210"}
                          className="min-h-[110px] resize-none font-mono text-sm"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>Format: Name – Relationship – Phone, one per line.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )} />
                </CardContent>
              </Card>

              {/* Save Button */}
              <div className="flex justify-end">
                <Button type="submit" disabled={upsert.isPending} className="gap-2 px-6">
                  {upsert.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  {upsert.isPending ? "Saving…" : "Save Profile"}
                </Button>
              </div>
            </form>
          </Form>
        )}
      </div>
    </AppLayout>
  );
}
