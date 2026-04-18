import React, { useEffect, useRef } from 'react';

const NoteModal = ({ note, onClose, onEdit }) => {
    const modalRef = useRef(null);
    const modalInstance = useRef(null);

    useEffect(() => {
        if (note && window.bootstrap) {
            modalInstance.current = new window.bootstrap.Modal(modalRef.current);
            modalInstance.current.show();
        }

        return () => {
            if (modalInstance.current) {
                modalInstance.current.hide();
            }
        };
    }, [note]);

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

    const handleHidden = () => {
        onClose();
    };

    if (!note) return null;

    return (
        <div 
            ref={modalRef}
            className="modal fade"
            tabIndex="-1"
            aria-hidden="true"
            onHidden={handleHidden}
        >
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">{note.title}</h5>
                        <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="关闭"
                        />
                    </div>
                    <div className="modal-body">
                        <div className="mb-3">
                            <h6 className="text-muted mb-2">创建时间:</h6>
                            <p>{formatDate(note.created_at)}</p>
                        </div>
                        {note.updated_at && (
                            <div className="mb-3">
                                <h6 className="text-muted mb-2">更新时间:</h6>
                                <p>{formatDate(note.updated_at)}</p>
                            </div>
                        )}
                        <div className="mb-3">
                            <h6 className="text-muted mb-2">内容:</h6>
                            <div className="note-content p-3 bg-light rounded">
                                {note.content || '暂无内容'}
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            data-bs-dismiss="modal"
                        >
                            关闭
                        </button>
                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={() => {
                                if (modalInstance.current) {
                                    modalInstance.current.hide();
                                }
                                onEdit(note);
                            }}
                        >
                            编辑笔记
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NoteModal;
