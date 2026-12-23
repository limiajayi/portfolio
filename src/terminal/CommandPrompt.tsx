import { type KeyboardEvent, useId, useState } from "react";
import styles from "./CommandPrompt.module.css";
import { type Command, filterCommands, findCommand } from "./commands";

interface CommandPromptProps {
    commands: readonly Command[];
    onRun: (target: string) => void;
}

export function CommandPrompt();
