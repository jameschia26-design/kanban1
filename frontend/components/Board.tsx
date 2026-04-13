"use client";

import { useState, useEffect } from "react";
import {
  DndContext,
  DragOverlay,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
  DragOverEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates, arrayMove } from "@dnd-kit/sortable";
import { v4 as uuidv4 } from "uuid";
import type { Board, Card as CardType, Column as ColumnType } from "../types";
import { dummyData } from "../data/dummyData";
import Column from "./Column";
import Card from "./Card";
import styles from "./Board.module.css";

export default function Board() {
  const [board, setBoard] = useState<Board | null>(null);
  const [activeCard, setActiveCard] = useState<CardType | null>(null);

  useEffect(() => {
    setBoard(dummyData);
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    if (active.data.current?.type === "card") {
      setActiveCard(active.data.current.card as CardType);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    if (!board) return;
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeColumn = board.columns.find((col) => col.cards.some((c) => c.id === activeId));
    const overColumn = board.columns.find((col) => col.id === overId || col.cards.some((c) => c.id === overId));

    if (!activeColumn || !overColumn || activeColumn.id === overColumn.id) return;

    setBoard((prev) => {
      if (!prev) return prev;
      const activeCard = activeColumn.cards.find((c) => c.id === activeId)!;
      return {
        columns: prev.columns.map((col) => {
          if (col.id === activeColumn.id) {
            return { ...col, cards: col.cards.filter((c) => c.id !== activeId) };
          }
          if (col.id === overColumn.id) {
            const overIndex = col.cards.findIndex((c) => c.id === overId);
            const insertIndex = overIndex >= 0 ? overIndex + 1 : col.cards.length;
            const newCards = [...col.cards];
            newCards.splice(insertIndex, 0, activeCard);
            return { ...col, cards: newCards };
          }
          return col;
        }),
      };
    });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveCard(null);

    if (!over || !board) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    if (activeId === overId) return;

    const column = board.columns.find((col) => col.cards.some((c) => c.id === activeId));
    if (!column) return;

    const oldIndex = column.cards.findIndex((c) => c.id === activeId);
    const newIndex = column.cards.findIndex((c) => c.id === overId);

    if (oldIndex !== -1 && newIndex !== -1) {
      setBoard((prev) => {
        if (!prev) return prev;
        return {
          columns: prev.columns.map((col) => {
            if (col.id === column.id) {
              return { ...col, cards: arrayMove(col.cards, oldIndex, newIndex) };
            }
            return col;
          }),
        };
      });
    }
  };

  const handleRename = (columnId: string, title: string) => {
    setBoard((prev) => {
      if (!prev) return prev;
      return {
        columns: prev.columns.map((col) => (col.id === columnId ? { ...col, title } : col)),
      };
    });
  };

  const handleAddCard = (columnId: string, title: string, details: string) => {
    const newCard: CardType = { id: uuidv4(), title, details };
    setBoard((prev) => {
      if (!prev) return prev;
      return {
        columns: prev.columns.map((col) =>
          col.id === columnId ? { ...col, cards: [...col.cards, newCard] } : col
        ),
      };
    });
  };

  const handleDeleteCard = (columnId: string, cardId: string) => {
    setBoard((prev) => {
      if (!prev) return prev;
      return {
        columns: prev.columns.map((col) =>
          col.id === columnId ? { ...col, cards: col.cards.filter((c) => c.id !== cardId) } : col
        ),
      };
    });
  };

  if (!board) return null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className={styles.board}>
        {board.columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            onRename={handleRename}
            onAddCard={handleAddCard}
            onDeleteCard={handleDeleteCard}
          />
        ))}
      </div>
      <DragOverlay>
        {activeCard ? <Card card={activeCard} onDelete={() => {}} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
