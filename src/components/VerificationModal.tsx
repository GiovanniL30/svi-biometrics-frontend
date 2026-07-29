import React, { useState } from "react"
import {
  Button,
  Modal,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
} from "@glinui/ui"

export default function VerificationModal({ triggerLabel = "Open Button Preview" }: { triggerLabel?: string }) {
  const [open, setOpen] = useState(false)

  return (
    <Modal open={open} onOpenChange={setOpen}>
      {!open && (
        <ModalTrigger asChild>
          <Button variant="liquid" size="lg">
            {triggerLabel}
          </Button>
        </ModalTrigger>
      )}

      <ModalContent
        variant="glass"
        className="max-w-md bg-[rgba(255,255,255,0.06)] dark:bg-[rgba(20,20,30,0.08)] backdrop-blur-[10px] border border-white/10 rounded-2xl"
      >
        <ModalHeader>
          <ModalTitle>Button Variants</ModalTitle>
          <ModalDescription>Preview the available button styles.</ModalDescription>
        </ModalHeader>

        <div className="flex flex-wrap justify-center gap-3 py-2">
          {/* <Button variant="default">Default</Button>
          <Button variant="glass">Glass</Button> */}
          <Button variant="liquid">Liquid</Button>
          {/* <Button variant="matte">Matte</Button>
          <Button variant="glow">Glow</Button>
          <Button variant="outline">Outline</Button> */}
          <Button variant="ghost">Ghost</Button>
        </div>

        <ModalFooter>
          <ModalClose asChild>
            <Button variant="ghost">Close</Button>
          </ModalClose>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
