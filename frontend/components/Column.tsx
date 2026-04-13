"use client";

import { useState } from "react";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import { Column as ColumnType, Card as CardType } from "../types";
import Card from "./Card";
import styles from "./Column.module.css";

interface ColumnProps {
  column: ColumnType;
  onRename: (id: string, title: string) => void;
  onAddCard: (columnId: string, title: string, details: string) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
}

export default function Column({ column, onRename, onAddCard, onDeleteCard }: ColumnProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(column.title);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState("");
  const [newCardDetails, setNewCardDetails] = useState("");

  const { setNodeRef, isOver } = useDroppable({ id: column.id, data: { type: "column" } });

  const handleTitleBlur = () => {
    setIsEditing(false);
    if (title.trim() && title !== column.title) {
      onRename(column.id, title.trim());
    } else {
      setTitle(column.title);
    }
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleTitleBlur();
    } else if (e.key === "Escape") {
      setTitle(column.title);
      setIsEditing(false);
    }
  };

  const handleAddCard = () => {
    if (newCardTitle.trim()) {
      onAddCard(column.id, newCardTitle.trim(), newCardDetails.trim());
      setNewCardTitle("");
      setNewCardDetails("");
      setShowAddForm(false);
    }
  };

  const handleCancelAdd = () => {
    setNewCardTitle("");
    setNewCardDetails("");
    setShowAddForm(false);
  };

  return (
    <div className={`${styles.column} ${isOver ? styles.over : ""}`}>
      <div className={styles.header}>
        {isEditing ? (
          <input
            className={styles.titleInput}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleTitleBlur}
            onKeyDown={handleTitleKeyDown}
            autoFocus
          />
        ) : (
          <h2 className={styles.title} onClick={() => setIsEditing(true)}>
            {column.title}
            <span className={styles.count}>{column.cards.length}</span>
          </h2>
        )}
      </div>

      <div ref={setNodeRef} className={styles.cardList}>
        <SortableContext items={column.cards.map((c) => c.id)} strategy={verticalListSortingStrategy}>
          {column.cards.map((card) => (
            <Card key={card.id} card={card} onDelete={(id) => onDeleteCard(column.id, id)} />
          ))}
        </SortableContext>
      </div>

      {showAddForm ? (
        <div className={styles.addForm}>
          <input
            className={styles.addInput}
            placeholder="Card title"
            value={newCardTitle}
            onChange={(e) => setNewCardTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddCard()}
            autoFocus
          />
          <textarea
            className={styles.addTextarea}
            placeholder="Card details (optional)"
            value={newCardDetails}
            onChange={(e) => setNewCardDetails(e.target.value)}
          />
          <div className={styles.addFormActions}>
            <button className={styles.addBtn} onClick={handleAddCard}>
              Add Card
            </button>
            <button className={styles.cancelBtn} onClick={handleCancelAdd}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button className={styles.addCardBtn} onClick={() => setShowAddForm(true)}>
          + Add a card
        </button>
      )}
    </div>
  );
}
