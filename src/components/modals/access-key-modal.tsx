import { UseDisclosureReturn } from "@heroui/use-disclosure";
import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Snippet } from "@heroui/react";
import React, { useEffect, useRef } from "react";

import { CopyIcon } from "@/src/components/icons";
import useQrCode from "@/src/hooks/use-qr-code";

const copyToClipboard = (text: string) => {
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text);
    }
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-9999px";
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    document.body.removeChild(textArea);
};

interface Props {
    disclosure: UseDisclosureReturn;
    value: string | undefined;
}

export default function AccessKeyModal({ disclosure, value }: Props) {
    const qrCodeContainerRef = useRef<HTMLDivElement>(null);

    const qrCode = useQrCode(qrCodeContainerRef);

    useEffect(() => {
        if (disclosure.isOpen) {
            qrCode(value);
        }
    }, [disclosure.isOpen, value]);

    return (
        <Modal isOpen={disclosure.isOpen} onOpenChange={disclosure.onOpenChange}>
            <ModalContent>
                <ModalHeader>🗝️ Access Key</ModalHeader>
                <ModalBody>
                    <div className="flex justify-center mb-4">
                        <div ref={qrCodeContainerRef} className="rounded-xl overflow-hidden bg-default-100" />
                    </div>

                    <div className="flex gap-2">
                        <Snippet
                            classNames={{
                                base: "!max-w-[280px] md:!max-w-[700px]",
                                copyButton: "hidden",
                                pre: "!ps-1 truncate"
                            }}
                            hideSymbol={true}
                            variant="flat"
                        >
                            {value}
                        </Snippet>
                        <Button isIconOnly size="sm" variant="flat" onPress={() => copyToClipboard(value)}>
                            <CopyIcon size={16} />
                        </Button>
                    </div>
                </ModalBody>
                <ModalFooter>
                    <Button variant="flat" onPress={disclosure.onClose}>
                        Ok
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
}
