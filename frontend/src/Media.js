import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Form, Upload, message, Image } from "antd";
import { PlusOutlined, UploadOutlined } from "@ant-design/icons";

const Media = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [fileList, setFileList] = useState([]);

  const fetchMedia = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/media");
      if (!res.ok) throw new Error("Failed to fetch media");
      const data = await res.json();
      const mapped = Array.isArray(data)
        ? data.map((it) => ({
            ...it,
            name: it.imageName,
            url: `http://localhost:8000/api/media/byName/${encodeURIComponent(
              it.imageName
            )}`,
          }))
        : [];
      setItems(mapped);
    } catch (err) {
      console.error(err);
      message.error("Could not load media");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const handleUpload = async () => {
    if (!fileList.length) {
      message.warning("Please choose an image to upload");
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("image", fileList[0].originFileObj);
      const res = await fetch("http://localhost:8000/api/media", {
        method: "POST",
        body: fd,
      });
      if (!res.ok) {
        const text =
          (await res.text().catch(() => "Upload failed")) || "Upload failed";
        message.error(text);
        return;
      }
      message.success("Uploaded");
      setModalVisible(false);
      setFileList([]);
      fetchMedia();
    } catch (err) {
      console.error(err);
      message.error("Upload error");
    } finally {
      setUploading(false);
    }
  };

  const columns = [
    {
      title: "Thumbnail",
      dataIndex: "url",
      key: "thumb",
      render: (url, record) =>
        url ? (
          <Image src={url} width={100} alt={record.name || "thumb"} />
        ) : null,
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Created",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (dt) => (dt ? new Date(dt).toLocaleString() : ""),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <h2 style={{ margin: 0 }}>Media</h2>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setModalVisible(true)}
        >
          Add image
        </Button>
      </div>

      <Table
        rowKey={(record) => record.id || record.url || record.name}
        dataSource={items}
        columns={columns}
        loading={loading}
        pagination={{ pageSize: 8 }}
      />

      <Modal
        title="Upload image"
        open={modalVisible}
        onOk={handleUpload}
        onCancel={() => {
          setModalVisible(false);
          setFileList([]);
        }}
        confirmLoading={uploading}
        okText="Upload"
      >
        <Form>
          <Form.Item label="Image">
            <Upload
              accept="image/*"
              beforeUpload={() => false}
              fileList={fileList}
              onChange={({ fileList: newList }) => setFileList(newList)}
              maxCount={1}
            >
              <Button icon={<UploadOutlined />}>Choose image</Button>
            </Upload>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Media;
