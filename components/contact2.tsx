
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Mail, Phone, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { CustomTitle } from '@/components/custom/title';

const formSchema = z.object({
    name: z.string().min(2, 'نام باید حداقل شامل ۲ کاراکتر باشد.'),
    email: z.string().email('لطفاً یک آدرس ایمیل معتبر وارد کنید.'),
    subject: z.string().min(5, 'موضوع باید حداقل ۵ کاراکتر باشد.'),
    message: z.string().min(10, 'متن پیام باید حداقل ۱۰ کاراکتر باشد.'),
});

const Contact = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            email: '',
            subject: '',
            message: '',
        },
    });

    const onSubmit = async () => {
        setIsSubmitting(true);

        // شبیه‌سازی ارسال فرم
        await new Promise((resolve) => setTimeout(resolve, 1000));

        toast('پیام شما با موفقیت ثبت شد. از همراهی شما با Walkover سپاسگزاریم.');

        form.reset();
        setIsSubmitting(false);
    };

    const contactInfo = [
        {
            icon: Mail,
            title: 'ایمیل',
            content: 'hello@walkover.ir',
        },
        {
            icon: Phone,
            title: 'شماره تماس',
            content: '۰۹۱۲ ۱۲۳ ۴۵۶۷',
        },
        {
            icon: MapPin,
            title: 'آدرس',
            content: 'ایران\nدفتر Walkover',
        },
    ];

    return (
        <section
            id="contact"
            dir="rtl"
            className="py-24 bg-black"
        >
            <div className="container mx-auto px-6">

                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2">

                    {/* اطلاعات تماس */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-8 text-right"
                    >
                        <div>
                            <CustomTitle className="mb-6 text-foreground dark:text-foreground">
                                ارتباط با Walkover
                            </CustomTitle>

                            <p className="mb-8 leading-8 text-muted-foreground font-pouran text-[18px]">
                                در صورت وجود پرسش، پیشنهاد، انتقاد یا درخواست مرتبط با محتوا،
                                داستان‌ها، پرونده‌های مرموز یا فروشگاه Walkover، می‌توانید از
                                طریق فرم زیر با ما در ارتباط باشید. نظرات و پیشنهادهای شما به
                                بهبود تجربه و محتوای Walkover کمک خواهد کرد.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {contactInfo.map((info, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.6,
                                        delay: index * 0.1,
                                    }}
                                    viewport={{ once: true }}
                                    className="flex items-start gap-4 text-right"
                                >
                                    <info.icon className="mt-1 size-5 shrink-0 text-muted-foreground" />

                                    <div>
                                        <h4 className="mb-1 font-semibold text-foreground font-pouran">
                                            {info.title}
                                        </h4>

                                        {info.icon === Mail ? (
                                            <a
                                                href={`mailto:${info.content}`}
                                                className="whitespace-pre-line text-muted-foreground transition-colors hover:text-primary font-pouran"
                                            >
                                                {info.content}
                                            </a>
                                        ) : (
                                            <p className="whitespace-pre-line leading-7 text-muted-foreground font-pouran">
                                                {info.content}
                                            </p>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* فرم تماس */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <Card className="border-border/50">
                            <CardContent className="p-8">
                                <Form {...form}>
                                    <form
                                        onSubmit={form.handleSubmit(onSubmit)}
                                        className="space-y-6 text-right"
                                        dir="rtl"
                                    >

                                        {/* نام و ایمیل */}
                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                                            <FormField
                                                control={form.control}
                                                name="name"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>نام</FormLabel>

                                                        <FormControl>
                                                            <Input
                                                                placeholder="نام و نام خانوادگی"
                                                                className="text-right"
                                                                {...field}
                                                            />
                                                        </FormControl>

                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            <FormField
                                                control={form.control}
                                                name="email"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>آدرس ایمیل</FormLabel>

                                                        <FormControl>
                                                            <Input
                                                                placeholder="your@email.com"
                                                                type="email"
                                                                dir="ltr"
                                                                className="text-left"
                                                                {...field}
                                                            />
                                                        </FormControl>

                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                        </div>

                                        {/* موضوع */}
                                        <FormField
                                            control={form.control}
                                            name="subject"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>موضوع</FormLabel>

                                                    <FormControl>
                                                        <Input
                                                            placeholder="موضوع پیام خود را وارد کنید"
                                                            className="text-right"
                                                            {...field}
                                                        />
                                                    </FormControl>

                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        {/* پیام */}
                                        <FormField
                                            control={form.control}
                                            name="message"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>متن پیام</FormLabel>

                                                    <FormControl>
                                                        <Textarea
                                                            placeholder="متن پیام خود را بنویسید..."
                                                            className="min-h-[120px] resize-none text-right leading-7"
                                                            {...field}
                                                        />
                                                    </FormControl>

                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        {/* دکمه ارسال */}
                                        <Button
                                            size="lg"
                                            type="submit"
                                            className="w-full bg-[#1C3270] text-white hover:bg-[#16285C] active:bg-[#101E46]"
                                            disabled={isSubmitting}
                                        >
                                            {isSubmitting ? 'در حال ارسال...' : 'ارسال پیام'}
                                        </Button>

                                    </form>
                                </Form>
                            </CardContent>
                        </Card>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
