import React, { useEffect, useRef } from 'react';

const DeleteConfirmModal = ({ note, onConfirm, onCancel }) => {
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

    const handleConfirm = () => {
        if (modalInstance.current) {
            modalInstance.current.hide();
        }
        onConfirm();
    };

    const handleHidden = () => {
        onCancel();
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
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header bg-danger text-white">
                        <h5 className="modal-title">确认删除</h5>
                        <button
                            type="button"
                            className="btn-close btn-close-white"
                            data-bs-dismiss="modal"
                            aria-label="关闭"
                        />
                    </div>
                    <div className="modal-body">
                        <p className="mb-0">
                            确定要删除笔记 <strong>"{note.title}"</strong> 吗？
                        </p>
                        <p className="text-muted mt-2 mb-0">
                            此操作无法撤销。
                        </p>
                    </div>
                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            data-bs-dismiss="modal"
                        >
                            取消
                        </button>
                        <button
                            type="button"
                            className="btn btn-danger"
                            onClick={handleConfirm}
                        >
                            确认删除
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DeleteConfirmModal;
