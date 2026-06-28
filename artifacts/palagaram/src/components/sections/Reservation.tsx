import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { MapPin, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type FormData = {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
};

export function Reservation() {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    await new Promise(r => setTimeout(r, 1000));
    alert(`Thank you, ${data.name}! Your reservation has been received. We'll confirm shortly.`);
    reset();
  };

  return (
    <section id="contact" className="py-24 bg-[#FAF8F5] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C89B5A]/30 to-transparent" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-4"
          >
            <span className="h-[1px] w-8 bg-[#C89B5A]" />
            <span className="text-[#C89B5A] uppercase tracking-widest text-sm font-semibold">
              Reserve Your Table
            </span>
            <span className="h-[1px] w-8 bg-[#C89B5A]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-[#4B352A]"
          >
            Join Us for a Meal
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <p className="text-[#4B352A]/70 text-lg leading-relaxed">
              Whether you're planning a family celebration, a quiet morning breakfast, or a business lunch —
              we'll have your table ready and your filter coffee waiting.
            </p>

            {[
              {
                icon: MapPin,
                label: "Location",
                value: "Main Road, Chidambaram,\nTamil Nadu 608001",
              },
              {
                icon: Phone,
                label: "Reservations",
                value: "+91 98765 43210",
              },
              {
                icon: Clock,
                label: "Open Daily",
                value: "6:00 AM – 10:30 PM\nAll Days, All Year",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="flex gap-5 items-start"
              >
                <div className="w-12 h-12 rounded-full bg-[#C89B5A]/12 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-[#C89B5A]" />
                </div>
                <div>
                  <p className="text-[#C89B5A] text-xs uppercase tracking-widest font-semibold mb-1">
                    {item.label}
                  </p>
                  <p className="text-[#4B352A] font-medium whitespace-pre-line">{item.value}</p>
                </div>
              </motion.div>
            ))}

            {/* Decorative element */}
            <div className="pt-6 border-t border-[#EADBC8]">
              <div className="flex items-center gap-4">
                <span className="h-[1px] w-8 bg-[#C89B5A]/40" />
                <span className="text-[#4B352A]/50 text-sm italic font-serif">
                  "Come as a guest, leave as family."
                </span>
              </div>
            </div>
          </motion.div>

          {/* Booking form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="bg-white border border-[#EADBC8] rounded-3xl p-8 shadow-lg space-y-5"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-[#4B352A] text-sm font-medium">
                    Your Name
                  </Label>
                  <Input
                    id="name"
                    data-testid="input-name"
                    placeholder="Priya R."
                    {...register("name", { required: true })}
                    className="border-[#EADBC8] focus:border-[#C89B5A] rounded-xl"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="phone" className="text-[#4B352A] text-sm font-medium">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    data-testid="input-phone"
                    placeholder="+91 98765 43210"
                    {...register("phone", { required: true })}
                    className="border-[#EADBC8] focus:border-[#C89B5A] rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="date" className="text-[#4B352A] text-sm font-medium">
                    Date
                  </Label>
                  <Input
                    id="date"
                    data-testid="input-date"
                    type="date"
                    {...register("date", { required: true })}
                    className="border-[#EADBC8] focus:border-[#C89B5A] rounded-xl"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="time" className="text-[#4B352A] text-sm font-medium">
                    Time
                  </Label>
                  <Input
                    id="time"
                    data-testid="input-time"
                    type="time"
                    {...register("time", { required: true })}
                    className="border-[#EADBC8] focus:border-[#C89B5A] rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="guests" className="text-[#4B352A] text-sm font-medium">
                  Number of Guests
                </Label>
                <Input
                  id="guests"
                  data-testid="input-guests"
                  type="number"
                  placeholder="2"
                  min="1"
                  max="50"
                  {...register("guests", { required: true })}
                  className="border-[#EADBC8] focus:border-[#C89B5A] rounded-xl"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="requests" className="text-[#4B352A] text-sm font-medium">
                  Special Requests{" "}
                  <span className="text-[#4B352A]/40 font-normal">(optional)</span>
                </Label>
                <Textarea
                  id="requests"
                  data-testid="input-requests"
                  placeholder="Birthday celebration, dietary needs, seating preference..."
                  {...register("requests")}
                  className="border-[#EADBC8] focus:border-[#C89B5A] rounded-xl resize-none"
                  rows={3}
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                data-testid="button-submit-reservation"
                className="w-full bg-[#C89B5A] hover:bg-[#B88A4A] text-white rounded-xl py-3 text-base font-semibold transition-all"
              >
                {isSubmitting ? "Sending..." : "Confirm Reservation"}
              </Button>

              <p className="text-center text-[#4B352A]/40 text-xs">
                We'll call to confirm within 30 minutes.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
