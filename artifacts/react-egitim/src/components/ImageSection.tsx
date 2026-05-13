import { motion } from "framer-motion";

export function ImageSection() {
    return (
        <section className="py-12 px-4 max-w-6xl mx-auto flex justify-center">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative group"
            >
                {/* Görselin arkasına hafif bir parlama efekti */}
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>

                <img
                    src="/React Arkaplan.png"
                    alt="React ve Yazılım Temalı Görsel"
                    className="relative rounded-2xl shadow-2xl border border-border w-full max-w-4xl h-auto object-cover"
                />
            </motion.div>
        </section>
    );
}