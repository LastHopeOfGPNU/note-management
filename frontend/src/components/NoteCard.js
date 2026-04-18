import React from 'react';

const NoteCard = ({ note, onEdit, onDelete, onView }) => {
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const truncateContent = (content, maxLength = 100) => {
        if (!content) return '';
        if (content.length <= maxLength) return content;
        return content.substring(0, maxLength) + '...';
    };

    return (
        <div className="card note-card mb-3">
            <div className="card-body">
                <h5 
                    className="card-title note-title text-primary"
                    onClick={() => onView(note)}
                >
                    {note.title}
                </h5>
                <p className="card-text note-content text-muted mb-2">
                    {truncateContent(note.content)}
                </p>
                <p className="card-text">
                    <small className="text-muted">
                        创建时间: {formatDate(note.created_at)}
                        {note.updated_at && (
                            <span className="ms-3">
                                更新时间: {formatDate(note.updated_at)}
                            </span>
                        )}
                    </small>
                </p>
                <div className="action-buttons">
                    <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => onView(note)}
                    >
                        查看
                    </button>
                    <button
                        type="button"
                        className="btn btn-sm btn-outline-warning"
                        onClick={() => onEdit(note)}
                    >
                        编辑
                    </button>
                    <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => onDelete(note)}
                    >
                        删除
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NoteCard;
