"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
  <section id="get-started" className="py-20 px-4 bg-linear-to-r from-primary/5 to-accent/5 border-t border-border">
      <motion.div
        className="max-w-3xl mx-auto text-center space-y-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Ready to Transform Your Workflow?</h2>
          <p className="text-xl text-muted-foreground">
            Join thousands of teams already using TaskFlow to manage their projects efficiently.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/auth/signup">
            <Button size="lg" className="gap-2">
              Start Free Today <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/auth/login">
            <Button size="lg" variant="outline">
              Already a member? Sign in
            </Button>
          </Link>
        </div>

        <p className="text-sm text-muted-foreground">No credit card required. Start managing tasks in seconds.</p>
      </motion.div>
    </section>
  )
}
