import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Section } from "@/components/layout/MainLayout";
import { CheckCircle2, Clock, Home, LineChart, Shield, Star, Users } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { ApplicationRequest, ApplicationResponse } from "@shared/api";

const formSchema = z.object({
  fullName: z.string().min(2, "Введите ФИО"),
  phone: z.string().min(5, "Введите телефон"),
  age: z.coerce.number().int().min(18, "Минимальный возраст 18"),
  social: z.string().optional(),
  gender: z.enum(["М", "Ж"], { required_error: "Выберите пол" }),
  address: z.string().min(3, "Укажите адрес"),
  education: z.string().min(2, "Укажите образование"),
  specialty: z.string().optional(),
  yearIn: z.string().optional(),
  yearOut: z.string().optional(),
  position: z.enum(["ОПП", "Продавец", "Кассир"], { required_error: "Выберите должность" }),
  store: z.enum(["store1", "store2", "store3", "store4", "store5", "store6", "store7", "store8"], { required_error: "Выберите магазин" }),
  experience: z.enum(["Да", "Нет"], { required_error: "Укажите опыт" }),
  experienceComment: z.string().optional(),
});

export default function Index() {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setSubmitting(true);
    const payload: ApplicationRequest = {
      fullName: values.fullName,
      phone: values.phone,
      age: values.age,
      social: values.social,
      gender: values.gender,
      address: values.address,
      education: values.education,
      specialty: values.specialty,
      yearIn: values.yearIn,
      yearOut: values.yearOut,
      position: values.position,
      store: values.store,
      experience: values.experience,
      hasExperience: values.experience === "Да",
      experienceComment: values.experienceComment,
    };

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as ApplicationResponse;
      if (!res.ok || !data.ok) throw new Error(data.message);
      toast.success("Анкета отправлена. Мы свяжемся с вами!", { duration: 5000 });
      reset();
    } catch (e: any) {
      toast.error(e?.message || "Ошибка отправки. Попробуйте позже.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="top" className="">
      <Hero />

      <Section id="about" className="py-16">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">О работе</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <AboutCard
              icon={<Users className="size-6 text-brand-red" />} 
              title="Функционал"
              items={[
                "Обслуживание покупателей и консультации",
                "Выкладка товара и контроль сроков",
                "Работа на кассе (для кассира)",
              ]}
            />
            <AboutCard
              icon={<Star className="size-6 text-brand-red" />} 
              title="Пожелания"
              items={[
                "Ответственность и вежливость",
                "Готовность обучаться",
                "Аккуратность и пунктуальность",
              ]}
            />
            <AboutCard
              icon={<Shield className="size-6 text-brand-red" />} 
              title="Гарантии от компании"
              items={[
                "Официальное трудоустройство",
                "Стабильные выплаты",
                "Дружный коллектив",
              ]}
            />
          </div>
        </div>
      </Section>

      <Section id="benefits" className="py-16 bg-neutral-50">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Почему стоит работать у нас</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Benefit icon={<Clock className="size-6" />} title="Удобный график 2/2" />
            <Benefit icon={<CheckCircle2 className="size-6" />} title="Зарплата 3 раза в месяц" />
            <Benefit icon={<LineChart className="size-6" />} title="Карьерный рост" />
            <Benefit icon={<Home className="size-6" />} title="Работа рядом с домом" />
          </div>
        </div>
      </Section>

      <Section id="form" className="py-16">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Анкета</h2>
          <p className="text-neutral-600 mb-8">Заполните форму, и мы свяжемся с вами в ближайшее время.</p>
          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="fullName">ФИО</Label>
              <Input id="fullName" placeholder="Иванов Иван Иванович" {...register("fullName")} />
              {errors.fullName && (<p className="text-sm text-red-600">{errors.fullName.message}</p>)}
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Телефон</Label>
              <Input id="phone" placeholder="+7 (___) ___-__-__" {...register("phone")} />
              {errors.phone && (<p className="text-sm text-red-600">{errors.phone.message}</p>)}
            </div>
            <div className="space-y-2">
              <Label htmlFor="age">Возраст</Label>
              <Input id="age" type="number" min={18} {...register("age", { valueAsNumber: true })} />
              {errors.age && (<p className="text-sm text-red-600">{errors.age.message as string}</p>)}
            </div>
            <div className="space-y-2">
              <Label>Пол</Label>
              <input type="hidden" {...register("gender")} />
              <Select onValueChange={(v) => setValue("gender", v as any)}>
                <SelectTrigger>
                  <SelectValue placeholder="Выберите" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="М">Мужской</SelectItem>
                  <SelectItem value="Ж">Женский</SelectItem>
                </SelectContent>
              </Select>
              {errors.gender && (<p className="text-sm text-red-600">{errors.gender.message as string}</p>)}
            </div>
            <div className="space-y-2">
              <Label htmlFor="social">Социальная сеть</Label>
              <Input id="social" placeholder="Ссылка на профиль (опционально)" {...register("social")} />
            </div>
            <div className="space-y-2 md:col-span-1 md:[grid-column:1/-1]">
              <Label htmlFor="address">Адрес проживания</Label>
              <Input id="address" placeholder="Город, улица, дом" {...register("address")} />
              {errors.address && (<p className="text-sm text-red-600">{errors.address.message}</p>)}
            </div>
            <div className="space-y-2">
              <Label htmlFor="education">Образование</Label>
              <Input id="education" {...register("education")} />
              {errors.education && (<p className="text-sm text-red-600">{errors.education.message}</p>)}
            </div>
            <div className="space-y-2">
              <Label htmlFor="specialty">Специальность</Label>
              <Input id="specialty" {...register("specialty")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="yearIn">Год поступления</Label>
              <Input id="yearIn" {...register("yearIn")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="yearOut">Год окончания</Label>
              <Input id="yearOut" {...register("yearOut")} />
            </div>
            <div className="space-y-2">
              <Label>Желаемая должность</Label>
              <input type="hidden" {...register("position")}/>
              <Select onValueChange={(v) => setValue("position", v as any)}>
                <SelectTrigger>
                  <SelectValue placeholder="Выберите должность" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ОПП">ОПП</SelectItem>
                  <SelectItem value="Прода��ец">Продавец</SelectItem>
                  <SelectItem value="Кассир">Кассир</SelectItem>
                </SelectContent>
              </Select>
              {errors.position && (<p className="text-sm text-red-600">{errors.position.message as string}</p>)}
            </div>
            <div className="space-y-2">
              <Label>Выберите магазин</Label>
              <input type="hidden" {...register("store")} />
              <Select onValueChange={(v) => setValue("store", v as any)}>
                <SelectTrigger>
                  <SelectValue placeholder="Выберите..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="store1">ул. Труда, 28б</SelectItem>
                  <SelectItem value="store2">ул. Советская, 193</SelectItem>
                  <SelectItem value="store3">ул. Советская, 185</SelectItem>
                  <SelectItem value="store4">ул. Карла Маркса, 164</SelectItem>
                  <SelectItem value="store5">ул. Карла Маркса, 168</SelectItem>
                  <SelectItem value="store6">ул. Галиуллина, 37</SelectItem>
                  <SelectItem value="store7">ул. Доменщиков, 3</SelectItem>
                  <SelectItem value="store8">ул. Ленинградская, 27</SelectItem>
                </SelectContent>
              </Select>
              {errors.store && (<p className="text-sm text-red-600">{errors.store.message as string}</p>)}
            </div>
            <div className="space-y-2">
              <Label>Опыт работы</Label>
              <input type="hidden" {...register("experience")}/>
              <Select onValueChange={(v) => setValue("experience", v as any)}>
                <SelectTrigger>
                  <SelectValue placeholder="Выберите" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Нет">Нет</SelectItem>
                  <SelectItem value="Да">Да</SelectItem>
                </SelectContent>
              </Select>
              {errors.experience && (<p className="text-sm text-red-600">{errors.experience.message as string}</p>)}
            </div>
            <div className="md:col-span-2 space-y-2">
              <Label htmlFor="experienceComment">Комментарий к опыту</Label>
              <Textarea id="experienceComment" rows={4} placeholder="Коротко опишите опыт работы" {...register("experienceComment")} />
            </div>
            <div className="md:col-span-2">
              <Button disabled={submitting} className="bg-brand-red hover:bg-brand-red/90 h-12 px-8">
                {submitting ? "Отправка..." : "Отправить анкету"}
              </Button>
            </div>
          </form>
        </div>
      </Section>
    </div>
  );
}

function Hero() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(215,0,31,0.15),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(215,0,31,0.12),transparent_40%),linear-gradient(180deg,#fff,rgba(255,255,255,0))]" />
      <div className="container relative pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
            Работа в «Красное <span className="text-brand-red">&</span> Белое»
          </h1>
          <p className="mt-4 text-lg text-neutral-700 max-w-2xl">
            Присоединяйся к нашей команде — стабильность, рост и достойная зарплата
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="bg-brand-red hover:bg-brand-red/90 h-12 px-8 text-base">
              <a href="#form">Заполнить анкету</a>
            </Button>
            <a href="#benefits" className="h-12 px-6 inline-flex items-center justify-center rounded-md border border-neutral-300 text-neutral-800 hover:bg-neutral-100">
              Узнать преимущества
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutCard({ icon, title, items }: { icon: React.ReactNode; title: string; items: string[] }) {
  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-3">
        <div className="inline-flex items-center justify-center rounded-lg bg-brand-red/10 text-brand-red p-2">
          {icon}
        </div>
        <h3 className="font-semibold text-lg">{title}</h3>
      </div>
      <ul className="space-y-2 text-neutral-700">
        {items.map((t) => (
          <li key={t} className="flex items-start gap-2">
            <span className="mt-1 size-1.5 rounded-full bg-brand-red" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Benefit({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3 text-brand-red">
        {icon}
        <h3 className="font-semibold">{title}</h3>
      </div>
    </div>
  );
}
