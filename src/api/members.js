const API_BASE_URL = 'http://localhost:8080';

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers
    }
  });

  if (!response.ok) {
    const responseText = await response.text();
    let message = responseText;

    try {
      const body = JSON.parse(responseText);
      message = body.message || body.error || responseText;
    } catch (error) {
      message = responseText;
    }

    throw new Error(message || `API request failed (${response.status})`);
  }

  if (response.status === 204) {
    return null;
  }

  const responseText = await response.text();
  return responseText ? JSON.parse(responseText) : null;
};

export const normalizeMember = (member) => {
  const normalizedMember = { ...member };
  delete normalizedMember.Password;
  delete normalizedMember.password;

  return {
    ...normalizedMember,
    userId: member.userId ?? member.User_id,
    userName: member.userName ?? member.User_Name,
    phoneNumber: member.phoneNumber ?? member.Phone_Number,
    createTime: member.createTime ?? member.Create_time,
    editTime: member.editTime ?? member.Edit_time
  };
};

export const registerMember = (member) => request('/members', {
  method: 'POST',
  body: JSON.stringify(member)
});

export const getMemberByPhone = async (phoneNumber) => {
  const member = await request(`/getUserDataByHibernateGet/${encodeURIComponent(phoneNumber)}`);
  return normalizeMember(member);
};

export const updateMemberName = async (userId, userName) => {
  const member = await request(`/members/${encodeURIComponent(userId)}`, {
    method: 'POST',
    body: JSON.stringify({ userName })
  });
  return member ? normalizeMember(member) : null;
};

export const deleteMember = (userId) => request(`/members/${encodeURIComponent(userId)}`, {
  method: 'DELETE'
});
